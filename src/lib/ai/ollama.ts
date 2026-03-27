export async function generateOllamaInsights(prompt: string, model: string = 'qwen2.5:7b'): Promise<string> {
  try {
    const res = await fetch('http://127.0.0.1:11434/api/generate', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model,
        prompt,
        stream: false,
      }),
    });

    if (!res.ok) {
      console.error('Ollama API error:', res.statusText);
      return 'AI Intelligence currently offline. Please ensure Ollama is running locally.';
    }

    const data = await res.json();
    return data.response;
  } catch (err) {
    console.error('Failed to connect to local Ollama:', err);
    return 'AI Intelligence disconnected. Local engine unreachable.';
  }
}
