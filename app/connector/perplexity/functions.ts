
interface PerplexityResponse {
  text: string;
  references: Array<string>;
}

interface APIResponse {
  id: string;
  model: string;
  created: number;
  citations: Array<string>;
  choices: Array<{
    message: {
      content: string;
      role: string;
    };
    index: number;
    finish_reason: string;
  }>;
}

/**
 * @readonly Exposes the function as an NDC function (the function should only query data without making modifications)
 * This function takes in a URL and extracts the raw HTML of the given URL, passes the HTML to AgentQL to extract structured data and return as a response.
 */
export async function searchWithPerplexity(query: string): Promise<PerplexityResponse> {
  const API_KEY = process.env.PERPLEXITY_API_KEY;
  const BASE_URL = 'https://api.perplexity.ai/chat/completions';
  
  if (!API_KEY) {
    throw new Error('Perplexity API key not found in environment variables');
  }

  try {
    const requestBody = {
      model: "sonar-pro",
      messages: [
        {
          role: "system",
          content: "You are a helpful search assistant. Be precise."
        },
        {
          role: "user",
          content: query
        }
      ],
      max_tokens: 1024,
      temperature: 0.2,
      top_p: 0.9,
      search_domain_filter: null,
      return_images: false,
      return_related_questions: false,
      search_recency_filter: null,
      top_k: 0,
      stream: false,
      presence_penalty: 0,
      frequency_penalty: 1,
      response_format: null
    };

    const response = await fetch(BASE_URL, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${API_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(requestBody)
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('API Error Response:', errorText);
      throw new Error(`Perplexity API error (${response.status}): ${errorText}`);
    }

    const data = await response.json() as APIResponse;
    
    return {
      text: data.choices[0].message.content,
      references: data.citations
    };
  } catch (error) {
    console.error('Perplexity API Error:', error);
    throw new Error(
      `Failed to perform Perplexity search: ${error instanceof Error ? error.message : 'Unknown error'}`
    );
  }
}