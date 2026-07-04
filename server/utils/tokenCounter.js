export const estimateTokens = (text) => Math.ceil(text.length / 4);

export const truncateToTokens = (text, maxTokens) => {
  const maxChars = maxTokens * 4;
  if (text.length <= maxChars) return text;
  return text.slice(0, maxChars) + "...";
};
