import { db } from '../db';
import { knowledge } from '../db/schema';
import { sql } from 'drizzle-orm';

export async function getRelevantKnowledge(userMessage: string, startupStage: string): Promise<string> {
  const lowerMsg = userMessage.toLowerCase();
  
  // Very basic keyword matching for knowledge retrieval
  const detectedTags: string[] = [];
  if (lowerMsg.includes('price') || lowerMsg.includes('pricing') || lowerMsg.includes('charge')) detectedTags.push('pricing');
  if (lowerMsg.includes('sales') || lowerMsg.includes('gtm') || lowerMsg.includes('outreach')) detectedTags.push('gtm', 'sales');
  if (lowerMsg.includes('hire') || lowerMsg.includes('hiring') || lowerMsg.includes('recruit')) detectedTags.push('hiring');
  if (lowerMsg.includes('churn') || lowerMsg.includes('retention') || lowerMsg.includes('leave')) detectedTags.push('retention', 'churn');
  if (lowerMsg.includes('investor') || lowerMsg.includes('fund') || lowerMsg.includes('raise')) detectedTags.push('fundraising');
  if (lowerMsg.includes('launch') || lowerMsg.includes('product') || lowerMsg.includes('mvp')) detectedTags.push('product', 'launch');

  if (detectedTags.length === 0) {
    return ''; // No relevant knowledge matched
  }

  // Fetch all knowledge entries that match the stage (or 'all')
  const rows = await db.select().from(knowledge).where(
    sql`${knowledge.stage} = ${startupStage} OR ${knowledge.stage} = 'all'`
  );

  // Score rows based on tag matches
  const scoredRows = rows.map(row => {
    let score = 0;
    const tags = row.tags || [];
    for (const tag of detectedTags) {
      if (tags.includes(tag)) score += 1;
    }
    return { ...row, score };
  });

  // Sort by score and take top 2
  const topRows = scoredRows
    .filter(r => r.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 2);

  if (topRows.length === 0) return '';

  return topRows.map(r => `[${r.category.toUpperCase()} PLAYBOOK] ${r.title}\n${r.content}`).join('\n\n');
}
