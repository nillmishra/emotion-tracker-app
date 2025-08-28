export function suggestCoping({ mood, stress }) {
  const suggestions = [];
  if (stress > 7) suggestions.push("Try 5-min box breathing.");
  if (mood < 5) suggestions.push("Write 3 gratitude notes.");
  if (mood >= 7 && stress <= 3) suggestions.push("Great job! Keep your routine.");
  return suggestions;
}