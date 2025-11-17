// server/src/config/gemini.js
const { GoogleGenerativeAI } = require('@google/generative-ai');

if (!process.env.GEMINI_API_KEY) {
  console.warn('⚠️ GEMINI_API_KEY is not set');
}

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// List models from your key (v1) and filter those that support generateContent
async function listSupportedModels() {
  try {
    const resp = await fetch(`https://generativelanguage.googleapis.com/v1/models?key=${process.env.GEMINI_API_KEY}`);
    const data = await resp.json();
    const models = Array.isArray(data.models) ? data.models : [];
    const usable = models
      .filter(m => (m.supportedGenerationMethods || []).includes('generateContent'))
      .map(m => m.name); // example: "models/gemini-1.5-flash" or "models/gemini-1.5-pro-latest"
    return usable;
  } catch (err) {
    console.error('Model list error:', err?.message || err);
    return [];
  }
}

function normalizeModelName(name) {
  // Accept "gemini-1.5-flash" -> "models/gemini-1.5-flash"
  if (!name) return null;
  return name.startsWith('models/') ? name : `models/${name}`;
}

let SELECTED_MODEL = null;

async function pickModel() {
  const preferred = process.env.GEMINI_MODEL; // e.g., "gemini-1.5-flash" or "gemini-1.5-pro-latest"
  const usable = await listSupportedModels();

  if (usable.length === 0) {
    console.error('❌ No usable Gemini models found for this API key/project.');
    return null;
  }

  if (preferred) {
    const candidate = normalizeModelName(preferred);
    if (usable.includes(candidate)) {
      console.log(`✅ Using configured Gemini model: ${candidate}`);
      return candidate;
    } else {
      console.warn(`⚠️ Configured GEMINI_MODEL "${preferred}" not in your allowed models. Falling back.`);
    }
  }

  // Fallback: pick the first usable model (often a "-latest" alias)
  console.log('✅ Using fallback Gemini model:', usable[0]);
  return usable[0];
}

const getModel = () => {
  if (!SELECTED_MODEL) {
    throw new Error('Gemini model not selected yet. Call testConnection() first.');
  }
  return genAI.getGenerativeModel({ model: SELECTED_MODEL });
};

const testConnection = async () => {
  try {
    SELECTED_MODEL = await pickModel();
    if (!SELECTED_MODEL) return false;

    const model = getModel();
    const result = await model.generateContent({
      contents: [{ role: 'user', parts: [{ text: 'ping' }]}]
    });
    await result.response.text();
    console.log(`✅ Gemini model ready: ${SELECTED_MODEL}`);
    return true;
  } catch (err) {
    console.error('❌ Gemini test failed:', err?.message || err);
    SELECTED_MODEL = null;
    return false;
  }
};

module.exports = { getModel, testConnection, listSupportedModels };