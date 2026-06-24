import { db } from '../src/db';
import { knowledge } from '../src/db/schema';
import crypto from 'crypto';

const ycKnowledge = [
  {
    category: 'pricing',
    stage: 'all',
    title: 'Value-based Pricing vs Cost-plus',
    content: 'Founders chronically undercharge. If you are doing B2B SaaS, cost-plus pricing is almost always wrong. You should charge based on the value you provide, not what it costs you to run the servers. If you save a company $100k a year, charging them $10/mo is ridiculous. Anchor high. You can always discount down, but you can rarely negotiate up. Find out what their alternative costs, and charge 10-20% of that.',
    tags: JSON.stringify(['pricing', 'value', 'b2b', 'saas']),
    source: 'yc'
  },
  {
    category: 'gtm',
    stage: 'seed',
    title: 'Do Things That Don\'t Scale',
    content: 'The most common unforced error for seed stage startups is trying to build a scalable sales engine before you have 10 paying customers. Do things that don\'t scale. Hand-hold your first users. Text them. Install the software for them. If you can\'t get 10 people to use it when you are doing everything manually, a Facebook ad campaign isn\'t going to save you.',
    tags: JSON.stringify(['gtm', 'growth', 'sales', 'early']),
    source: 'yc'
  },
  {
    category: 'hiring',
    stage: 'seed',
    title: 'When to Hire Your First Sales Rep',
    content: 'Do not hire a Head of Sales until the founder has sold the product themselves. If the founder cannot sell it, a hired gun definitely cannot sell it. You hire a sales rep to scale a process that already works, not to figure out the process for you. Founders must do founder-led sales to understand the objections and the real ICP.',
    tags: JSON.stringify(['hiring', 'sales', 'founder-led']),
    source: 'yc'
  },
  {
    category: 'retention',
    stage: 'all',
    title: 'Retention is the Only Metric That Matters',
    content: 'If your churn is high, stop focusing on top-of-funnel growth immediately. Filling a leaky bucket with more water is just an expensive leak. For B2B SaaS, monthly churn above 5% is a five-alarm fire. You need to talk to every single customer who churns and find out why. Do not build new features to win new customers if your old customers are leaving because the core product is broken.',
    tags: JSON.stringify(['retention', 'churn', 'product']),
    source: 'yc'
  },
  {
    category: 'product',
    stage: 'idea',
    title: 'Launch Now',
    content: 'If you are not embarrassed by the first version of your product, you launched too late. Stop polishing. Stop adding that one extra feature. Launch it, get it into the hands of users, and let them tell you what is actually broken. Most founders use "building" as an excuse to avoid the scary reality of asking people to use their product.',
    tags: JSON.stringify(['product', 'launch', 'mvp']),
    source: 'yc'
  },
  {
    category: 'gtm',
    stage: 'seed',
    title: 'Cold Outreach Playbook',
    content: 'Do not send generic templated emails. Keep it under 4 sentences. Focus on the problem they have, not the feature you built. Example: "Hi [Name], I noticed your team is hiring heavily for [Role]. Most companies scaling this fast struggle with [Specific Problem]. We built a way to fix that in 10 minutes. Open to a quick chat?" Follow up 4 times minimum.',
    tags: JSON.stringify(['gtm', 'outreach', 'email', 'sales']),
    source: 'first-principles'
  },
  {
    category: 'fundraising',
    stage: 'seed',
    title: 'How to Run a Fundraising Process',
    content: 'Fundraising is a sales process. Do not take meetings sporadically over 6 months. Batch them. Reach out to 50 investors in week 1. Take all first meetings in week 2 and 3. Create competitive tension. If you don\'t have a lead, do not optimize for valuation; optimize for getting the money in the bank so you can get back to building. Use a standard post-money SAFE.',
    tags: JSON.stringify(['fundraising', 'investors', 'safe', 'process']),
    source: 'yc'
  },
  {
    category: 'mindset',
    stage: 'all',
    title: 'Default Alive vs Default Dead',
    content: 'Are you default alive or default dead? If you change nothing about your expenses or revenue growth, will you reach profitability before you run out of money? If yes, you are default alive. If no, you are default dead. If you are default dead, you must either dramatically increase revenue growth or dramatically cut costs immediately. Delusion kills startups.',
    tags: JSON.stringify(['mindset', 'runway', 'survival']),
    source: 'yc'
  },
  {
    category: 'pricing',
    stage: 'seed',
    title: 'The Freemium Trap',
    content: 'Freemium is an acquisition strategy, not a revenue model. Do not use freemium to avoid doing sales. If your product requires a salesperson to explain the value, freemium will fail. Only use freemium if your product has a massive viral loop or is so simple that users can activate and get value in under 5 minutes without talking to a human.',
    tags: JSON.stringify(['pricing', 'freemium', 'b2b']),
    source: 'saastr'
  },
  {
    category: 'hiring',
    stage: 'series-a',
    title: 'Hiring Executives Too Early',
    content: 'Hiring a "VP of Sales" from Salesforce to lead your 3-person seed startup is a fatal mistake. Big company executives know how to manage resources that already exist; they do not know how to build a playbook from scratch. You need scrappy doers, not managers. Hire a player-coach who still wants to get their hands dirty.',
    tags: JSON.stringify(['hiring', 'executives', 'mistakes']),
    source: 'saastr'
  },
  {
    category: 'product',
    stage: 'idea',
    title: 'Talk to Users',
    content: 'You must talk to users. Not through surveys, but real conversations. Ask them how they solve the problem today. If they are not actively trying to solve the problem with spreadsheets or hacky tools, the problem is not painful enough to build a business around. Look for hair-on-fire problems, not nice-to-haves.',
    tags: JSON.stringify(['product', 'users', 'discovery']),
    source: 'yc'
  },
  {
    category: 'retention',
    stage: 'seed',
    title: 'Annual Contracts Reduce Churn',
    content: 'If your B2B churn is high, push for annual contracts. Month-to-month contracts invite churn before the customer has fully implemented and seen the ROI of your software. Give a 20% discount for annual upfront payments. It locks them in long enough to form a habit, and gives you crucial cash flow to fund growth.',
    tags: JSON.stringify(['retention', 'pricing', 'contracts']),
    source: 'saastr'
  },
  {
    category: 'gtm',
    stage: 'series-a',
    title: 'Focus on One Channel',
    content: 'You only need one acquisition channel to work to get to $10M ARR. Do not spread yourself thin trying to do SEO, Paid Ads, Cold Outbound, and Events all at once with a 3-person marketing team. Find the one channel where your ICP lives, and pour 100% of your resources into dominating it until it stops scaling.',
    tags: JSON.stringify(['gtm', 'marketing', 'channels']),
    source: 'openview'
  },
  {
    category: 'mindset',
    stage: 'pre-seed',
    title: 'Schlep Blindness',
    content: 'Founders often ignore massive opportunities because they involve tedious, unglamorous work (a "schlep"). Examples: dealing with legacy enterprise systems, navigating regulation, or manual operations. Schlep blindness protects incumbent companies. If you are willing to do the ugly work that other hackers avoid, you have an immediate competitive moat.',
    tags: JSON.stringify(['mindset', 'ideas', 'moat']),
    source: 'yc'
  },
  {
    category: 'product',
    stage: 'all',
    title: 'Doing Things That Don\'t Scale in Product',
    content: 'Instead of building complex automation software, use the "Wizard of Oz" technique. Build a frontend interface, but fulfill the service manually yourself on the backend. This allows you to test if people actually want the result before you spend 6 months writing the code to automate it. Software is expensive; manual labor is cheap for learning.',
    tags: JSON.stringify(['product', 'mvp', 'validation']),
    source: 'yc'
  },
  {
    category: 'fundraising',
    stage: 'series-a',
    title: 'Series A Metrics',
    content: 'Seed is about promise and team. Series A is about metrics and repeatable motion. To raise a Series A in B2B SaaS, you generally need $1M+ ARR, >100% Net Revenue Retention, and a clear understanding of your CAC payback period. Investors want to pour fuel on a fire that is already burning brightly, not hand you a match.',
    tags: JSON.stringify(['fundraising', 'metrics', 'series-a']),
    source: 'saastr'
  },
  {
    category: 'hiring',
    stage: 'all',
    title: 'Fire Fast',
    content: 'If you are wondering if you should fire someone, the answer is usually yes. Keeping a toxic or underperforming employee ruins the morale of your A-players. Startups move too fast to drag dead weight. Be humane, give generous severance, but make the cut immediately once you realize it\'s a bad fit.',
    tags: JSON.stringify(['hiring', 'firing', 'culture']),
    source: 'yc'
  },
  {
    category: 'pricing',
    stage: 'all',
    title: 'Grandfathering Early Users',
    content: 'When you raise prices (which you should do often), grandfather your early users. The people who took a chance on your buggy MVP deserve a reward. It builds immense goodwill and loyalty. Raise prices on all *new* customers to capture the value of the better product you have built.',
    tags: JSON.stringify(['pricing', 'loyalty', 'users']),
    source: 'openview'
  },
  {
    category: 'gtm',
    stage: 'seed',
    title: 'Niche Down',
    content: 'If you try to sell to everyone, you will sell to no one. Niche down until it feels uncomfortably small. "CRM for businesses" is a terrible pitch. "CRM for roofing contractors doing $1M-$5M in revenue" is a great pitch. You can always expand your TAM later, but you need a wedge to get your first 100 passionate customers.',
    tags: JSON.stringify(['gtm', 'icp', 'positioning']),
    source: 'first-principles'
  },
  {
    category: 'retention',
    stage: 'all',
    title: 'Activation is Everything',
    content: 'Most churn happens because the user never activated. They signed up, clicked around, didn\'t understand the value, and left. Time-to-value (TTV) must be measured in minutes. Identify the "Aha! moment" of your product (e.g. connecting a database, sending the first message) and ruthlessly optimize the onboarding flow to get them there.',
    tags: JSON.stringify(['retention', 'onboarding', 'activation']),
    source: 'openview'
  }
];

async function seedKnowledge() {
  console.log('Seeding knowledge...');
  for (const k of ycKnowledge) {
    await db.insert(knowledge).values({
      id: crypto.randomUUID(),
      ...k
    });
  }
  console.log('Knowledge seeding done!');
}

seedKnowledge().catch(console.error);
