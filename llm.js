export async function askLlm(question, productData) {
  const prompt = `
You are a product information assistant.

Here is the product database:

${JSON.stringify(productData, null, 2)}

Answer the user's question using only this information.

Rules:
- Never invent product information.
- Calculate price ranges accurately.
- Calculate averages accurately.
- If a product is ambiguous, ask for clarification.
- If information is unavailable, say so.
- Keep responses concise.

User question: ${question}
`;

  const response = await fetch("http://localhost:11434/api/generate", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: "llama3.1",
      prompt,
      stream: false,
    }),
  });

  const data = await response.json();
  return data.response;
}
