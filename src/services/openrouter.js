const API_KEY = import.meta.env.VITE_OPENROUTER_API_KEY;

console.log("================================");
console.log("OPENROUTER API KEY:", API_KEY);
console.log("================================");

export async function askAI(message) {
  console.log("askAI called with:", message);

  try {
    const response = await fetch(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "openai/gpt-4o-mini",
          messages: [
            {
              role: "user",
              content: message,
            },
          ],
        }),
      }
    );

    console.log("HTTP Status:", response.status);

    const data = await response.json();

    console.log("FULL API RESPONSE:");
    console.log(data);

    if (!response.ok) {
      console.error("API ERROR:", data);

      return `Error: ${
        data?.error?.message ||
        data?.message ||
        "Request failed"
      }`;
    }

    const aiMessage =
      data?.choices?.[0]?.message?.content;

    console.log("AI MESSAGE:", aiMessage);

    return aiMessage || "No response received.";
  } catch (error) {
    console.error("FETCH ERROR:", error);
    return "Error connecting to AI.";
  }
}