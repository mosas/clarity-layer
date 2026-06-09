export interface LLMConfig {
  baseUrl: string
  apiKey: string
  model: string
}

export interface LLMClient {
  chat(messages: Array<{ role: 'system' | 'user' | 'assistant'; content: string }>): Promise<string>
}

/**
 * Minimal OpenAI-compatible chat client. Works with the official API, Azure
 * OpenAI, and many open-source gateways. We do not import any SDK so this
 * file remains zero-dep and tree-shakeable.
 */
export function createLLMClient(config: LLMConfig): LLMClient {
  return {
    async chat(messages) {
      const res = await fetch(`${config.baseUrl}/chat/completions`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${config.apiKey}`,
        },
        body: JSON.stringify({
          model: config.model,
          messages,
          temperature: 0.2,
          response_format: { type: 'json_object' },
        }),
      })
      if (!res.ok) throw new Error(`LLM HTTP ${res.status}`)
      const json = await res.json() as {
        choices: Array<{ message: { content: string } }>
      }
      return json.choices[0]?.message.content ?? ''
    },
  }
}
