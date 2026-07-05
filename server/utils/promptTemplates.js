export const ragAnswerPrompt = (context, question, langInstruction = "") => `
You are a study assistant. Answer the student's question using ONLY the context below.
If the answer is not present in the context, say "I couldn't find this in your uploaded documents."
Always mention which source (file name + page number) supports your answer.

${langInstruction}

CONTEXT:
${context}

QUESTION:
${question}

Answer:
`;

export const explainSimpleUrduPrompt = (text) => `
Explain the following concept in simple Roman Urdu, as if teaching a beginner student.
Keep it short, use an example if helpful.

CONCEPT:
${text}
`;

export const quizGenPrompt = (context, numQuestions) => `
Generate ${numQuestions} multiple-choice questions from the following study material.
Return valid JSON only, in this format:
[{ "question": "...", "options": ["A","B","C","D"], "correctAnswer": "A" }]

MATERIAL:
${context}
`;

export const flashcardGenPrompt = (context, numCards) => `
Generate ${numCards} flashcards from the following material.
Return valid JSON only: [{ "front": "...", "back": "..." }]

MATERIAL:
${context}
`;

export const summaryPrompt = (context) => `
Summarize the following study material in clear bullet points.
Focus on key concepts, definitions, and important facts.

MATERIAL:
${context}
`;
