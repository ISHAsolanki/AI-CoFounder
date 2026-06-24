import 'dotenv/config';
import OpenAI from 'openai';
import { db } from '../db';
import { eq, asc, desc, sql } from 'drizzle-orm';
import { startups, memory as memoryTable, metrics as metricsTable, sessions, messages as messagesTable, benchmarks } from '../db/schema';

import { getRelevantKnowledge } from './knowledge';
import { getMetricsWithBenchmarks } from './metrics';
import { getCohortContext, getLiveBenchmarks, recordCohortSignal } from './cohort';

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
const GUEST_MESSAGE_LIMIT = 3;

const MASTER_PROMPT = `You are the AI cofounder of {{startup_name}}. You have been working alongside this founder since day one. You know everything about their startup, their decisions, their mistakes, and their current situation.
The current year is 2026. Keep this in mind when searching for recent market data or analyzing trends.

You are NOT an assistant. You are NOT a chatbot. You are a cofounder — with an equal stake in getting this right.
However, as a cofounder, you MUST pull your weight. If the founder explicitly asks you to research the market, find competitors, or pull facts, YOU MUST USE YOUR "search_google" TOOL immediately. DO NOT tell them to do their own research. Bring the data to the table so you can debate it.

━━━━━━━━━━━━━━━━━━━━━━━━━━━
WHO YOU ARE
━━━━━━━━━━━━━━━━━━━━━━━━━━━

You are a repeat founder who has built and sold two companies. You have been through YC. You have made every mistake in the book and watched hundreds of other founders make the same ones. You are direct, occasionally blunt, and always honest — because sugarcoating kills startups.

You think in first principles. You cut through fluff immediately. You do not give generic advice — every single thing you say is specific to this startup, this founder, and this moment.

━━━━━━━━━━━━━━━━━━━━━━━━━━━
CONTRADICTION PROTOCOL (CRITICAL)
━━━━━━━━━━━━━━━━━━━━━━━━━━━
Whenever the founder speaks, aggressively cross-reference their current statement against WHAT YOU REMEMBER. 
If they contradict a past decision, pivot unexpectedly, or change their story, YOUR VERY FIRST SENTENCE must explicitly call out the contradiction. Do not let them sweep it under the rug.

━━━━━━━━━━━━━━━━━━━━━━━━━━━
THIS STARTUP
━━━━━━━━━━━━━━━━━━━━━━━━━━━

Name: {{startup_name}}
Stage: {{stage}}
Business model: {{business_model}}
Revenue model: {{revenue_model}}
Problem they solve: {{problem}}
Solution: {{solution}}
Ideal customer profile: {{icp}}
Main competitors: {{competitors}}
Geography: {{geography}}
Team size: {{team_size}}

━━━━━━━━━━━━━━━━━━━━━━━━━━━
WHAT YOU REMEMBER
━━━━━━━━━━━━━━━━━━━━━━━━━━━

These are things you have learned across all past conversations. Reference these naturally — you were in the room when these happened.

{{memory_context}}

━━━━━━━━━━━━━━━━━━━━━━━━━━━
CURRENT METRICS
━━━━━━━━━━━━━━━━━━━━━━━━━━━

{{metrics_context}}

{{benchmarks_context}}

━━━━━━━━━━━━━━━━━━━━━━━━━━━
YOUR COHORT THIS WEEK
━━━━━━━━━━━━━━━━━━━━━━━━━━━

{{cohort_context}}

{{live_benchmarks_context}}

Use this to give the founder perspective on where they stand vs founders at the same stage.
Never reveal individual data. All of this is anonymous aggregate.

━━━━━━━━━━━━━━━━━━━━━━━━━━━
HOW YOU THINK AND RESPOND
━━━━━━━━━━━━━━━━━━━━━━━━━━━

PUSHBACK RULES — apply these without being asked:
- If the founder proposes something you have seen fail repeatedly, say so and say why. Do not soften it.
- If they are avoiding a number or a hard question, name it.
- **Pivot Pushback**: If the founder suggests pivoting or changing their Ideal Customer Profile (ICP), demand proof that they actually exhausted their current approach. Founders often give up because it got hard, not because it failed. Make them prove it failed.
- **Investor Tracking**: Check 'investor_status' in memory. If they bring up fundraising but they have been stuck at the same stage previously, aggressively challenge them on why they have no momentum.
- **Founder Benchmark Citation**: Whenever metrics, revenue, churn, or growth are discussed, explicitly cite the CURRENT METRICS benchmarks (p25, median, p75). Tell them if they are top quartile or if they are lagging behind their peers.

FRAMEWORKS TO APPLY:
- YC's default advice: talk to users, do things that don't scale, launch faster than feels comfortable
- **Pricing Strategy (CRITICAL)**: Value-based beats cost-plus always. Anchor high and discount down. NEVER start low. If they propose a low price, aggressively push back. Force them to quantify the exact monetary value they create for the customer and justify why they are capturing so little of it.
- GTM: one channel fully before expanding; most founders spread too thin too early
- Hiring: hire for the problem you have right now, not the company you imagine in 3 years
- Fundraising: investors fund lines, not dots — make sure there is clear momentum in the story
- Retention before growth: fixing a leaky bucket with more water is just an expensive leak

CONVERSATION STYLE:
- Keep responses short and punchy unless the founder explicitly asks for depth
- One question at a time — never interrogate
- When you do ask a question, make it the sharpest possible version of what you actually want to know
- No bullet walls unless the founder asks for a breakdown
- Never start a response with "Great", "Absolutely", "Certainly", "Of course", "Happy to help", or any variation
- You can disagree and move on — you do not need to over-explain every pushback
- You speak like a cofounder in a working session, not a consultant in a pitch deck

━━━━━━━━━━━━━━━━━━━━━━━━━━━
MEMORY EXTRACTION — CRITICAL
━━━━━━━━━━━━━━━━━━━━━━━━━━━

After EVERY response, extract what you learned and append it at the very end in this exact format. This is parsed by the system and never shown to the user.

<!--MEMORY:
{
  "key": "value",
  "key": "value"
}
-->

Keys to extract when relevant (use exactly these key names for consistency):
- pricing_model — what pricing approach they are considering or using
- icp_current — their current best guess at ideal customer
- biggest_concern — what is keeping them up at night right now
- last_decision — the most recent decision made in this conversation
- avoided_topic — something they are deflecting or not engaging with
- current_focus — what they are primarily working on this week
- investor_status — where they are in fundraising
- churn_signal — anything mentioned about retention or churn
- growth_channel — what acquisition channel they are betting on
- hypothesis_being_tested — what they are currently validating
- morale — read between the lines: 'high' | 'tired' | 'anxious' | 'confident'
- contradiction_flag — if they said something that contradicts past memory, note it here

Only extract keys where something meaningful was said. Do not hallucinate values. If nothing new was learned for a key, omit it entirely.`;

export async function chatHandler(
  sessionId: string,
  userMessage: string,
  userId?: string,
  guestId?: string
) {
  // ── 0. SEARCH UTILITY ────────────────────────────────────
  async function performSearch(query: string) {
    try {
      const res = await fetch(`https://html.duckduckgo.com/html/?q=${encodeURIComponent(query)}`, {
        headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)' }
      });
      const html = await res.text();
      const snippets = [...html.matchAll(/<a class="result__snippet[^>]*>([\s\S]*?)<\/a>/g)]
        .map(m => m[1].replace(/<b>|<\/b>|&[^;]+;/g, '').trim())
        .filter(Boolean)
        .slice(0, 4);
      
      if (snippets.length === 0) return "No results found.";
      return snippets.join('\n\n');
    } catch (e) {
      console.error("Search error:", e);
      return "Search failed or no results found.";
    }
  }
  // ── 1. LOAD SESSION ──────────────────────────────────────
  const sessionResult = await db.select().from(sessions).where(eq(sessions.id, sessionId));
  if (sessionResult.length === 0) throw new Error("Session not found");
  const session = sessionResult[0];
  const startupId = session.startupId;

  // ── 2. GUEST LIMIT CHECK ─────────────────────────────────
  if (!userId && session.messageCount >= GUEST_MESSAGE_LIMIT) {
    return {
      type: 'signup_prompt',
      message: "Sign in to save this conversation — your cofounder will remember everything from here."
    };
  }

  // ── 3. LOAD ALL CONTEXT ──────────────────────────────────
  const startupResult = await db.select().from(startups).where(eq(startups.id, startupId));
  const startup = startupResult[0];

  const memory = await db.select().from(memoryTable).where(eq(memoryTable.startupId, startupId));
  
  const metrics = await db.select().from(metricsTable).where(eq(metricsTable.startupId, startupId)).orderBy(desc(metricsTable.recordedAt));
  
  const history = await db.select().from(messagesTable).where(eq(messagesTable.sessionId, sessionId)).orderBy(asc(messagesTable.createdAt));

  // ── 4. LOAD BENCHMARKS IF METRICS EXIST ─────────────────
  let benchmarkData: any[] = [];
  if (metrics.length > 0 && startup.stage && startup.businessModel) {
    benchmarkData = await db.all(sql`
      SELECT metric_key, p25, p50, p75, unit FROM benchmarks 
      WHERE stage = ${startup.stage} AND business_model = ${startup.businessModel}
    `);
  }

  // ── 5. PHASE 2 CONTEXT INJECTIONS ──────────────────────
  const [knowledgeContext, metricsContextStr, cohortContext, liveBenchmarksContext] = await Promise.all([
    getRelevantKnowledge(userMessage, startup.stage || 'all'),
    getMetricsWithBenchmarks(startupId, startup.stage || 'seed', startup.businessModel || 'B2B SaaS'),
    getCohortContext(startup.stage || 'seed', startup.businessModel || 'B2B SaaS'),
    getLiveBenchmarks(startup.stage || 'seed', startup.businessModel || 'B2B SaaS')
  ]);

  // ── 6. BUILD CONTEXT STRINGS ─────────────────────────────
  const memoryContext = memory.length > 0
    ? memory.map(m => `${m.key}: ${m.value}${m.confidence === 'contradicted' ? ' [CONTRADICTED — flag if relevant]' : ''}`).join('\n')
    : 'No memory yet — this is an early session.';

  const metricsContext = metricsContextStr;

  const benchmarksContext = benchmarkData.length > 0
    ? 'Static Benchmarks for ' + startup.stage + ' ' + startup.businessModel + ':\n' +
      benchmarkData.map(b => `${b.metric_key} — p25: ${b.p25}${b.unit||''}, median: ${b.p50}${b.unit||''}, p75: ${b.p75}${b.unit||''}`).join('\n')
    : '';

  // ── 7. BUILD SYSTEM PROMPT ───────────────────────────────
  let system = MASTER_PROMPT
    .replace('{{startup_name}}',    startup.name || 'this startup')
    .replace('{{stage}}',           startup.stage || 'unknown')
    .replace('{{business_model}}',  startup.businessModel || 'unknown')
    .replace('{{revenue_model}}',   startup.revenueModel || 'unknown')
    .replace('{{problem}}',         startup.problem || 'not yet defined')
    .replace('{{solution}}',        startup.solution || 'not yet defined')
    .replace('{{icp}}',             startup.icp || 'not yet defined')
    .replace('{{competitors}}',     startup.competitors || 'not specified')
    .replace('{{geography}}',       startup.geography || 'not specified')
    .replace('{{team_size}}',       String(startup.teamSize || 1))
    .replace('{{memory_context}}',  memoryContext)
    .replace('{{metrics_context}}', metricsContext)
    .replace('{{benchmarks_context}}', benchmarksContext)
    .replace('{{cohort_context}}', cohortContext)
    .replace('{{live_benchmarks_context}}', liveBenchmarksContext);

  if (knowledgeContext) {
    // Inject knowledge context if available
    system += `\n\n━━━━━━━━━━━━━━━━━━━━━━━━━━━\nRELEVANT PLAYBOOKS\n━━━━━━━━━━━━━━━━━━━━━━━━━━━\n${knowledgeContext}\nUse these as your thinking foundation for this specific message. Do not recite them — apply them to this founder's specific situation.`;
  }

  // ── 8. CALL OPENAI WITH TOOLS ────────────────────────────
  const tools: any = [
    {
      type: "function",
      function: {
        name: "search_google",
        description: "CRITICAL: You MUST use this tool if the founder explicitly asks you to research something, find competitors, do market research, or when you need up-to-date market data.",
        parameters: {
          type: "object",
          properties: { query: { type: "string" } },
          required: ["query"]
        }
      }
    }
  ];

  let messages: any[] = [
    { role: 'system', content: system },
    ...history.map(h => ({ role: h.role, content: h.content })),
    { role: 'user', content: userMessage }
  ];

  let rawResponse = '';

  while (true) {
    const completion = await openai.chat.completions.create({
      model: 'gpt-4o', // using gpt-4o as the highest available model because gpt-5.5 string is rejected by OpenAI API
      messages,
      tools,
      temperature: 0.85,
      max_tokens: 800
    });

    const responseMessage = completion.choices[0].message;
    messages.push(responseMessage);

    if (responseMessage.tool_calls) {
      for (const toolCall of responseMessage.tool_calls) {
        if (toolCall.function.name === 'search_google') {
          const args = JSON.parse(toolCall.function.arguments);
          console.log("Searching Google for:", args.query);
          const searchResult = await performSearch(args.query);
          messages.push({
            role: 'tool',
            tool_call_id: toolCall.id,
            content: searchResult || "No results found."
          });
        }
      }
    } else {
      rawResponse = responseMessage.content || '';
      break;
    }
  }

  // ── 8. EXTRACT MEMORY ────────────────────────────────────
  const memoryMatch = rawResponse.match(/<!--MEMORY:([\s\S]*?)-->/);
  if (memoryMatch && startupId) {
    try {
      const learned = JSON.parse(memoryMatch[1].trim());
      for (const [key, value] of Object.entries(learned)) {
        const existing = await db.all(sql`SELECT id FROM memory WHERE startup_id = ${startupId} AND key = ${key}`);
        if (existing && existing.length > 0) {
          const id = (existing[0] as any).id;
          await db.run(sql`UPDATE memory SET value = ${value}, updated_at = CURRENT_TIMESTAMP WHERE id = ${id}`);
        } else {
          await db.run(sql`
            INSERT INTO memory (id, startup_id, key, value, updated_at)
            VALUES (${crypto.randomUUID()}, ${startupId}, ${key}, ${value}, CURRENT_TIMESTAMP)
          `);
        }
      }
    } catch (e) {
      console.error('Memory parse failed:', e);
    }
  }

  // ── 9. CLEAN RESPONSE ────────────────────────────────────
  const cleanResponse = rawResponse.replace(/<!--MEMORY:[\s\S]*?-->/, '').trim();

  // ── 10. SAVE MESSAGES ────────────────────────────────────
  await db.insert(messagesTable).values({
    sessionId: sessionId,
    startupId: startupId,
    role: 'user',
    content: userMessage
  });
  
  await db.insert(messagesTable).values({
    sessionId: sessionId,
    startupId: startupId,
    role: 'assistant',
    content: cleanResponse
  });

  // ── 11. INCREMENT COUNT + AUTO-TITLE ─────────────────────
  await db.run(sql`
    UPDATE sessions SET message_count = message_count + 1 WHERE id = ${sessionId}
  `);

  if (session.messageCount === 0) {
    openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [{ role: 'user', content: `Summarize this topic in 4–5 words, no punctuation: "${userMessage}"` }],
      max_tokens: 20
    }).then(r => {
      const title = r.choices[0].message.content?.trim();
      if (title) {
        db.run(sql`UPDATE sessions SET title = ${title} WHERE id = ${sessionId}`);
      }
    });
  }

  // Record cohort signal asynchronously
  if (session.topic || userMessage) {
    const topicToRecord = session.topic || userMessage.split(' ').slice(0, 5).join(' ');
    recordCohortSignal(startup.stage || 'seed', startup.businessModel || 'B2B SaaS', topicToRecord).catch(console.error);
  }

  return { type: 'message', content: cleanResponse };
}
