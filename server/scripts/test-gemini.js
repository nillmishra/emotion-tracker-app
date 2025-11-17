/* Quick CLI test for Gemini */
require('dotenv').config();
const { getModel, testConnection } = require('../src/config/gemini');

(async () => {
  const ok = await testConnection();
  if (!ok) {
    console.error('Gemini not ready. Check GEMINI_API_KEY and GEMINI_MODEL');
    process.exit(1);
  }

  try {
    const model = getModel();
    const prompt = 'Reply in one sentence: Say "MindfulBot OK".';
    const result = await model.generateContent({
      contents: [{ role: 'user', parts: [{ text: prompt }]}]
    });

    console.log('Response:', await result.response.text());
    process.exit(0);
  } catch (e) {
    console.error('Error:', e?.message || e);
    process.exit(1);
  }
})();