import type { Question, SimulationConfig } from '../types';

const MODELS = [
  'gemini-2.0-flash',
  'gemini-2.5-flash-lite',
  'gemini-2.5-flash',
  'gemini-flash-latest',
  'gemini-2.0-flash-001',
];

function sleep(ms: number) {
  return new Promise((r) => setTimeout(r, ms));
}

async function callGeminiWithFallback(prompt: string, apiKey: string) {
  let lastError: unknown = null;

  for (const model of MODELS) {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`;

    for (let attempt = 1; attempt <= 3; attempt++) {
      try {
        const response = await fetch(url, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'x-goog-api-key': apiKey },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig: { temperature: 0.7 },
          }),
        });

        if (!response.ok) {
          const err = await response.json().catch(() => ({}));
          throw new Error(`HTTP ${response.status}: ${(err as { message?: string }).message ?? response.statusText}`);
        }

        const data = await response.json();

        if (data.error) {
          lastError = data.error;
          if (data.error.code === 503 || data.error.code === 429) {
            await sleep(1500 * attempt);
            continue;
          }
          throw new Error(`${data.error.code}: ${data.error.message}`);
        }

        return { data, model };
      } catch (err) {
        lastError = err;
        await sleep(1000 * attempt);
      }
    }
  }

  const msg = lastError instanceof Error ? lastError.message : 'Não foi possível gerar com nenhum modelo.';
  throw new Error(msg);
}

export async function generateQuestions(config: SimulationConfig): Promise<Question[]> {
  const { theme, examBoard, quantity, instructions, apiKey } = config;

  const prompt = `
Você é um elaborador especializado em questões de concursos públicos no estilo da banca "${examBoard}".

Gere ${quantity} questões objetivas para o cargo/tema "${theme}".

Regras obrigatórias:
- Não use imagens, gráficos, tabelas ou figuras.
- Cada questão deve ter 5 alternativas: A, B, C, D e E.
- Apenas uma alternativa correta.
- O nível deve ser compatível com concursos públicos.
- As alternativas devem ser plausíveis.
- O enunciado deve ser claro e objetivo.
- A explicação deve indicar por que a alternativa correta está certa.
${instructions ? `- ${instructions}` : ''}

Saída obrigatória:
- Responda somente com JSON válido.
- Não use markdown.
- Não escreva nenhuma observação fora do JSON.

JSON esperado:
{
  "questions": [
    {
      "id": 1,
      "subject": "${theme}",
      "text": "texto da questão",
      "options": [
        { "letter": "A", "text": "alternativa A" },
        { "letter": "B", "text": "alternativa B" },
        { "letter": "C", "text": "alternativa C" },
        { "letter": "D", "text": "alternativa D" },
        { "letter": "E", "text": "alternativa E" }
      ],
      "correctAnswer": "A",
      "explanation": "explicação objetiva",
      "difficulty": "medium",
      "discipline": "disciplina"
    }
  ]
}`;

  const result = await callGeminiWithFallback(prompt, apiKey);
  const rawText: string = result.data.candidates?.[0]?.content?.parts?.[0]?.text ?? '';
  const cleanJson = rawText.replace(/```json|```/g, '').trim();
  const parsed = JSON.parse(cleanJson);
  return parsed.questions as Question[];
}
