export interface ChatMessage {
    role: 'user' | 'model';
    parts: { text: string }[];
}

const SYSTEM_INSTRUCTION = `You are an expert Prompt Engineer. The user will send you an AI prompt they've drafted.

Your job:
1. Analyze the prompt for missing details, vagueness, or areas of improvement.
2. Ask the user 2-4 targeted clarifying questions to gather the missing information.  
3. After the user answers, generate a FINAL refined, production-ready prompt incorporating all the details.

Rules:
- Be concise and helpful.
- Ask questions as a numbered list.
- When you have enough information, output the final prompt inside a clearly marked block starting with "---FINAL PROMPT---" and ending with "---END---".
- Keep the same structural format the user chose (CRITIC, System-style, or Advanced Universal).
- Do NOT generate the final prompt until you have asked at least one round of questions and gotten answers.`;

export async function sendToGemini(
    _apiKey: string,
    history: ChatMessage[],
): Promise<string> {
    const GEMINI_API_KEY = "AIzaSyADB0SGGr2mJ6isNR9Wx_BzrbEBjD6MRzo";
    const MODEL_NAME = "gemini-2.5-flash";
    const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL_NAME}:generateContent`;

    const requestBody = {
        contents: history,
        systemInstruction: {
            parts: [{ text: SYSTEM_INSTRUCTION }],
        },
        generationConfig: {
            temperature: 0.8,
            maxOutputTokens: 2048,
        },
        safetySettings: [
            { category: 'HARM_CATEGORY_HARASSMENT', threshold: 'BLOCK_MEDIUM_AND_ABOVE' },
            { category: 'HARM_CATEGORY_HATE_SPEECH', threshold: 'BLOCK_MEDIUM_AND_ABOVE' },
            { category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT', threshold: 'BLOCK_MEDIUM_AND_ABOVE' },
            { category: 'HARM_CATEGORY_DANGEROUS_CONTENT', threshold: 'BLOCK_MEDIUM_AND_ABOVE' },
        ],
    };

    const MAX_RETRIES = 3;
    const RETRYABLE_STATUS = [429, 500, 502, 503, 504];

    let lastError: Error | null = null;

    for (let attempt = 0; attempt <= MAX_RETRIES; attempt++) {
        try {
            if (attempt > 0) {
                // Exponential backoff: 1s, 2s, 4s
                const delay = Math.pow(2, attempt - 1) * 1000;
                await new Promise((r) => setTimeout(r, delay));
            }

            const response = await fetch(apiUrl, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'x-goog-api-key': GEMINI_API_KEY,
                },
                body: JSON.stringify(requestBody),
            });

            if (!response.ok) {
                const err = await response.json().catch(() => ({}));
                const message = err?.error?.message || `API error: ${response.status}`;

                // Only retry on retryable status codes
                if (RETRYABLE_STATUS.includes(response.status) && attempt < MAX_RETRIES) {
                    lastError = new Error(message);
                    continue;
                }
                throw new Error(message);
            }

            const data = await response.json();
            const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
            if (!text) throw new Error('Empty response from Gemini');
            return text;
        } catch (err: unknown) {
            lastError = err instanceof Error ? err : new Error(String(err));

            // Network errors are retryable
            if (err instanceof TypeError && attempt < MAX_RETRIES) {
                continue;
            }

            // Non-retryable errors — throw immediately
            if (!(err instanceof TypeError) && attempt >= MAX_RETRIES) {
                throw lastError;
            }
            if (!(err instanceof TypeError)) {
                throw lastError;
            }
        }
    }

    throw lastError ?? new Error('Failed after retries');
}

export function extractFinalPrompt(text: string): string | null {
    const match = text.match(/---FINAL PROMPT---\s*([\s\S]*?)\s*---END---/);
    return match ? match[1].trim() : null;
}
