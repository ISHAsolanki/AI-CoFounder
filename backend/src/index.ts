import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { db } from './db';
import { chatHandler } from './api/chat';
import { getMetricsWithBenchmarks } from './api/metrics';
import { aggregateLiveMetricBenchmarks } from './api/cohort';
import { users, startups, sessions, messages as messagesTable } from './db/schema';
import { eq, asc, sql, or } from 'drizzle-orm';
import cron from 'node-cron';

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.post('/api/sessions/init', async (req, res) => {
  try {
    const { guestId, userId } = req.body;
    if (!guestId && !userId) return res.status(400).json({ error: 'guestId or userId required' });

    // Find or create startup
    let startupId;
    const existingStartup = await db.select().from(startups).where(
      or(
        userId ? eq(startups.userId, userId as string) : undefined,
        guestId ? eq(startups.guestId, guestId as string) : undefined
      )
    );
    
    if (existingStartup.length > 0) {
      startupId = existingStartup[0].id;
    } else {
      const newId = crypto.randomUUID();
      await db.insert(startups).values({
        id: newId,
        userId: userId || null,
        guestId: guestId || null,
        name: 'My Startup',
      });
      startupId = newId;
    }

    // Create a new session
    const sessionId = crypto.randomUUID();
    await db.insert(sessions).values({
      id: sessionId,
      startupId,
      userId: userId || null,
      guestId: guestId || null,
      title: 'New Conversation',
    });

    res.json({ sessionId });
  } catch (error: any) {
    console.error('Init error:', error);
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/sessions', async (req, res) => {
  try {
    const { guestId, userId } = req.query;
    if (!guestId && !userId) return res.status(400).json({ error: 'guestId or userId required' });

    const userSessions = await db.select()
      .from(sessions)
      .where(or(
        userId ? eq(sessions.userId, userId as string) : undefined,
        guestId ? eq(sessions.guestId, guestId as string) : undefined
      ))
      .orderBy(sql`${sessions.createdAt} DESC`);

    const sessionIds = userSessions.map(s => s.id);
    let latestMessages: Record<string, string> = {};
    
    if (sessionIds.length > 0) {
      const msgs = await db.all(sql`
        SELECT session_id, content 
        FROM messages 
        WHERE session_id IN (${sql.raw(sessionIds.map(id => `'${id}'`).join(','))})
        ORDER BY created_at DESC
      `);
      for (const m of msgs as any[]) {
        if (!latestMessages[m.session_id]) {
          latestMessages[m.session_id] = m.content;
        }
      }
    }

    // Map to the format needed by the frontend
    const formattedSessions = userSessions.map(s => {
      // Very basic relative date formatting
      // SQLite CURRENT_TIMESTAMP is UTC, so we append 'Z' if it's a raw string without a timezone
      let dateStrInput = s.createdAt;
      if (typeof dateStrInput === 'string' && !dateStrInput.includes('T')) {
        dateStrInput = dateStrInput.replace(' ', 'T') + 'Z';
      }
      const date = new Date(dateStrInput || Date.now());
      const now = new Date();
      const diffMs = now.getTime() - date.getTime();
      const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
      const diffDays = Math.floor(diffHours / 24);
      
      let dateStr = "Just now";
      if (diffDays > 0) dateStr = diffDays === 1 ? "Yesterday" : `${diffDays} days ago`;
      else if (diffHours > 0) dateStr = diffHours === 1 ? "1 hour ago" : `${diffHours} hours ago`;
      else {
        const diffMins = Math.floor(diffMs / (1000 * 60));
        if (diffMins > 0) dateStr = diffMins === 1 ? "1 min ago" : `${diffMins} mins ago`;
      }

      let snippet = latestMessages[s.id] || '';
      if (snippet.length > 60) snippet = snippet.slice(0, 60) + '...';

      return {
        id: s.id,
        name: s.title || 'New Conversation',
        status: s.messageCount > 0 ? "In progress" : "Active",
        date: dateStr,
        snippet,
        color: "hsl(262, 60%, 92%)", 
        text: "hsl(262, 60%, 50%)"
      };
    });

    res.json(formattedSessions);
  } catch (error: any) {
    console.error('Sessions error:', error);
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/startups', async (req, res) => {
  try {
    const { guestId, userId, name, stage, businessModel, icp, problem, solution, competitors, revenueModel, geography, teamSize } = req.body;
    if (!guestId && !userId) return res.status(400).json({ error: 'guestId or userId required' });

    await db.run(sql`
      UPDATE startups 
      SET 
        name = ${name || null}, stage = ${stage || null}, business_model = ${businessModel || null}, 
        icp = ${icp || null}, problem = ${problem || null}, solution = ${solution || null}, 
        competitors = ${competitors || null}, revenue_model = ${revenueModel || null}, 
        geography = ${geography || null}, team_size = ${teamSize || 1}, onboarded = 1
      WHERE ${userId ? sql`user_id = ${userId}` : sql`1=0`} OR ${guestId ? sql`guest_id = ${guestId}` : sql`1=0`}
    `);

    res.json({ success: true });
  } catch (error: any) {
    console.error('Startups error:', error);
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/metrics', async (req, res) => {
  try {
    const { guestId, userId, metricsData } = req.body; // metricsData: { key: string, value: number }[]
    if (!guestId && !userId) return res.status(400).json({ error: 'guestId or userId required' });

    const existingStartup = await db.select().from(startups).where(
      or(
        userId ? eq(startups.userId, userId as string) : undefined,
        guestId ? eq(startups.guestId, guestId as string) : undefined
      )
    );
    if (existingStartup.length === 0) return res.status(404).json({ error: 'Startup not found' });
    const startupId = existingStartup[0].id;

    for (const m of metricsData) {
      await db.run(sql`
        INSERT INTO metrics (id, startup_id, key, value, recorded_at)
        VALUES (${crypto.randomUUID()}, ${startupId}, ${m.key}, ${m.value}, CURRENT_TIMESTAMP)
      `);
    }

    res.json({ success: true });
  } catch (error: any) {
    console.error('Metrics error:', error);
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/metrics/:startupId', async (req, res) => {
  try {
    const { startupId } = req.params;
    const startupResult = await db.select().from(startups).where(eq(startups.id, startupId));
    if (startupResult.length === 0) return res.status(404).json({ error: 'Startup not found' });
    
    const s = startupResult[0];
    const metricsComparison = await getMetricsWithBenchmarks(startupId, s.stage || 'seed', s.businessModel || 'B2B SaaS');
    
    res.json({ metricsComparison });
  } catch (error: any) {
    console.error('Get metrics error:', error);
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/chat', async (req, res) => {
  try {
    const { sessionId, message, userId, guestId } = req.body;
    if (!sessionId || !message) {
      return res.status(400).json({ error: 'sessionId and message are required' });
    }
    const response = await chatHandler(sessionId, message, userId, guestId);
    res.json(response);
  } catch (error: any) {
    console.error('Chat error:', error);
    res.status(500).json({ error: error.message || 'Internal server error' });
  }
});

app.get('/api/chat/:sessionId', async (req, res) => {
  try {
    const { sessionId } = req.params;
    const sessionMessages = await db.select()
      .from(messagesTable)
      .where(eq(messagesTable.sessionId, sessionId))
      .orderBy(asc(messagesTable.createdAt));
      
    res.json({ messages: sessionMessages.map((m: any) => ({ role: m.role, content: m.content })) });
  } catch (error: any) {
    console.error('Fetch chat error:', error);
    res.status(500).json({ error: error.message || 'Internal server error' });
  }
});

// Clerk webhook for guest migration
app.post('/api/webhooks/clerk', async (req, res) => {
  try {
    const event = req.body;
    if (event.type === 'user.created') {
      const userId = event.data.id;
      // In a real app, you would pass the guestId from Clerk metadata
      // For this example, let's assume guestId is passed in unsafeMetadata
      const guestId = event.data.unsafe_metadata?.guestId;
      
      if (guestId && userId) {
        await db.insert(users).values({ id: userId, email: event.data.email_addresses[0]?.email_address }).onConflictDoNothing();
        await db.run(sql`UPDATE startups SET user_id = ${userId}, guest_id = NULL WHERE guest_id = ${guestId}`);
        await db.run(sql`UPDATE sessions SET user_id = ${userId}, guest_id = NULL WHERE guest_id = ${guestId}`);
        console.log(`Migrated guest ${guestId} to user ${userId}`);
      }
    }
    res.json({ received: true });
  } catch (error) {
    console.error('Webhook error:', error);
    res.status(500).json({ error: 'Webhook processing failed' });
  }
});

// Schedule the weekly aggregation to run every Sunday at midnight
cron.schedule('0 0 * * 0', () => {
  aggregateLiveMetricBenchmarks().catch(console.error);
});

app.listen(port, () => {
  console.log(`Backend server running on http://localhost:${port}`);
});
