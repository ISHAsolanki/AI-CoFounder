# AI Cofounder Platform

© 2026 Isha. All Rights Reserved.

## Project Description

The **AI Cofounder Platform** is a complete, full-stack web application built for early-stage startup founders. Unlike generic chatbots or standard AI assistants, this system features a custom backend architecture and dynamic frontend workspace that together act as an equal-stake cofounder. It challenges assumptions, tracks founder consistency across sessions, aggressively scrutinizes pricing and go-to-market strategies, and cross-references startup metrics against live Y Combinator (YC) benchmarks.

## Overview of the Algorithm

The AI Cofounder is powered by a multi-layered context injection algorithm combined with automated memory extraction and live web search:

1. **Context Parsing**: Before answering any query, the backend retrieves the founder's exact stage (Idea, Pre-Seed, Seed, Series A), business model, and Ideal Customer Profile (ICP). 
2. **Metric Benchmarking**: The user's live metrics (ARR, Churn Rate, Runway) are dynamically compared against static and live cohort benchmarks to provide a `p25`, `median`, and `p75` percentile context to the AI.
3. **Automated Memory Extraction**: After every interaction, the AI parses its own outputs using a hidden JSON syntax (`<!--MEMORY: {...}-->`) to autonomously update its internal database. It tracks crucial signals like `pricing_model`, `biggest_concern`, `morale`, and `investor_status`.
4. **The Contradiction Protocol**: The AI continuously cross-references incoming queries against its stored memory. If a founder contradicts a past decision (e.g., pivoting away from an ICP without proof of failure), the AI is hard-coded to aggressively call out the contradiction in its first sentence.
5. **Real-time Web Research**: The backend utilizes an integrated search scraper. When the AI model (`gpt-5.5`) requires factual verification or market research, it executes a function call to search the web natively, pulling in live search results before formulating its final response.

## Project Setup

### Prerequisites
- Node.js (v18+)
- SQLite
- Clerk Account (for Authentication)
- OpenAI API Key

### Installation

1. **Clone the repository** and navigate into the directory.
2. **Setup the Backend**:
   ```bash
   cd backend
   npm install
   # Create a .env file and add your OPENAI_API_KEY
   npm run db:push    # Initialize the SQLite database schema
   npm run db:seed    # Seed initial YC playbooks and benchmarks
   npm run dev        # Start the API server on localhost:3000
   ```
3. **Setup the Frontend**:
   ```bash
   cd frontend
   npm install
   # Create a .env file and add your VITE_CLERK_PUBLISHABLE_KEY
   npm run dev        # Start the Vite React app
   ```

### Usage
Open your browser to `http://localhost:5173`. Click the "Connect metrics" button in the hero card to set your startup's context, and begin chatting with your AI Cofounder.