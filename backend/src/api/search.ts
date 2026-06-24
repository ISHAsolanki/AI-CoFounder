export async function performInternetResearch(query: string): Promise<string> {
  const apiKey = process.env.TAVILY_API_KEY;
  if (!apiKey) {
    return "Internet search failed: TAVILY_API_KEY is not set in the backend environment. Remind the user to configure it.";
  }

  try {
    const response = await fetch('https://api.tavily.com/search', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        api_key: apiKey,
        query: query,
        search_depth: "basic",
        include_answer: true,
        max_results: 3
      }),
    });

    if (!response.ok) {
      return `Internet search failed: API returned status ${response.status}`;
    }

    const data = await response.json();
    return `Research Results for "${query}":\n\nAnswer: ${data.answer || 'No direct answer found.'}\n\nSources:\n${data.results.map((r: any) => `- ${r.title}: ${r.content}`).join('\n')}`;
  } catch (error: any) {
    console.error('Search error:', error);
    return `Internet search failed: ${error.message}`;
  }
}
