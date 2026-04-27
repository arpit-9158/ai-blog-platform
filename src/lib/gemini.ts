import "server-only";

const MIN_SUMMARY_WORDS = 120;
const MAX_SUMMARY_WORDS = 200;

function normalizeText(text: string) {
  return text
    .replace(/\s+/g, " ")
    .replace(/\s+([.,!?;:])/g, "$1")
    .trim();
}

function countWords(text: string) {
  return normalizeText(text).split(" ").filter(Boolean).length;
}

function limitWords(text: string, maxWords: number) {
  const words = normalizeText(text).split(" ").filter(Boolean);

  if (words.length <= maxWords) {
    return words.join(" ");
  }

  return `${words.slice(0, maxWords).join(" ").replace(/[.,;:!?-]+$/, "")}.`;
}

function stripSummaryDecorations(text: string) {
  return normalizeText(text)
    .replace(/^```(?:text|markdown)?/i, "")
    .replace(/```$/i, "")
    .replace(/^\s*(summary|ai summary|concise summary)\s*:\s*/i, "")
    .replace(/^["'`]+|["'`]+$/g, "")
    .trim();
}

function fallbackSummary(title: string, body: string) {
  const cleanBody = normalizeText(body);
  const sentences = cleanBody
    .split(/(?<=[.!?])\s+/)
    .map((sentence) => sentence.trim())
    .filter((sentence) => sentence.length > 20);

  const selected: string[] = [];
  let wordTotal = 0;

  for (const sentence of sentences) {
    const words = countWords(sentence);

    if (selected.length >= 4 || wordTotal + words > MAX_SUMMARY_WORDS) {
      break;
    }

    selected.push(sentence);
    wordTotal += words;

    if (wordTotal >= MIN_SUMMARY_WORDS) {
      break;
    }
  }

  const summary =
    selected.length > 0
      ? selected.join(" ")
      : `${title}: ${cleanBody.slice(0, 500).replace(/[^\w\s.,!?;:-]+$/g, "")}`;

  return limitWords(stripSummaryDecorations(summary), MAX_SUMMARY_WORDS);
}

function finalizeSummary(text: string, title: string, body: string) {
  const cleaned = stripSummaryDecorations(text);

  if (!cleaned) {
    return fallbackSummary(title, body);
  }

  const bodyWords = countWords(body);
  const summaryWords = countWords(cleaned);

  if (bodyWords > 0 && summaryWords > bodyWords * 0.75) {
    return fallbackSummary(title, body);
  }

  return limitWords(cleaned, MAX_SUMMARY_WORDS);
}

export async function generatePostSummary(title: string, body: string) {
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    return fallbackSummary(title, body);
  }

  const model = process.env.GEMINI_MODEL ?? "gemini-2.0-flash";
  const prompt = `You are an expert blog editor. Create a professional, concise summary of the blog post below.

Rules:
- Write 150 to 200 words.
- Summarize the main idea, key arguments, and useful takeaways.
- Paraphrase in fresh language. Do not copy full sentences from the original.
- Do not include headings, labels, bullets, markdown, quotes, or phrases like "This blog post".
- Return only the final summary paragraph that should be stored in a database summary field.

Title: ${title}

Blog post:
${body}`;

  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        cache: "no-store",
        body: JSON.stringify({
          contents: [
            {
              parts: [{ text: prompt }],
            },
          ],
          generationConfig: {
            temperature: 0.25,
            topP: 0.9,
            maxOutputTokens: 320,
          },
        }),
      },
    );

    if (!response.ok) {
      return fallbackSummary(title, body);
    }

    const data = await response.json();
    const text = data?.candidates?.[0]?.content?.parts
      ?.map((part: { text?: string }) => part.text ?? "")
      .join(" ")
      .trim();

    return finalizeSummary(text, title, body);
  } catch {
    return fallbackSummary(title, body);
  }
}
