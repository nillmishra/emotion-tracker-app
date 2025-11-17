const { getModel } = require('../config/gemini');
const DEBUG = process.env.GEMINI_DEBUG === 'true';

function pickTextFromResponse(resp) {
  try {
    if (!resp) return '';
    if (typeof resp.text === 'function') return resp.text(); // library helper
    const c = resp.candidates?.[0];
    if (c?.content?.parts?.length) {
      return c.content.parts.map(p => p.text || '').join('').trim();
    }
  } catch (_) {}
  return '';
}

class GeminiService {
  constructor() {
    this.systemPrompt = `You are MindfulBot, a compassionate mental health support assistant.

- Be empathetic, non-judgmental, and concise (2–3 short paragraphs).
- Do not diagnose or give medical advice.
- Encourage healthy coping and suggest professional help for serious concerns.
- If crisis indicators appear, provide emergency resources immediately.
- Use a warm, friendly tone.`;
  }

  async getChatResponse(userMessage, history = []) {
    try {
      let convo = `${this.systemPrompt}\n\n`;
      for (const msg of history.slice(-10)) {
        const who = msg.role === 'assistant' ? 'MindfulBot' : 'User';
        convo += `${who}: ${msg.content}\n`;
      }
      convo += `User: ${userMessage}\nMindfulBot:`;

      const model = getModel();
      const result = await model.generateContent({
        contents: [{ role: 'user', parts: [{ text: convo }]}]
      });

      const raw = result.response;

      if (DEBUG) {
        const c0 = raw?.candidates?.[0];
        console.log('--- Gemini DEBUG ---');
        console.log('finishReason:', c0?.finishReason);
        console.log('safetyRatings:', c0?.safetyRatings);
        console.log('text():', await raw.text());
        console.log('--- Gemini DEBUG ---');
      }

      const text = pickTextFromResponse(raw) || (await raw.text()) || '';

      // If empty or blocked, send a controlled fallback
      if (!text || text.trim().length === 0) {
        return {
          message:
            "I’m here with you. I couldn’t generate a response just now, but I’m listening. Would you like to share a bit more?",
          suggestedActions: ['Try again', 'View resources', 'Grounding exercise'],
          error: true,
          metadata: {
            finishReason: raw?.candidates?.[0]?.finishReason || 'unknown'
          }
        };
      }

      return {
        message: text,
        suggestedActions: this.suggest(userMessage),
        metadata: { at: new Date().toISOString() }
      };
    } catch (e) {
      console.error('Gemini API Error:', e?.message || e);
      return {
        message:
          "I’m here with you. I'm having a brief connection issue, but I'm listening. Would you share a bit more?",
        suggestedActions: ['Try again', 'View resources', 'Grounding exercise'],
        error: true
      };
    }
  }

  suggest(msg) {
    const s = msg.toLowerCase();
    const out = [];
    if (s.includes('anxious') || s.includes('anxiety') || s.includes('worried')) {
      out.push('Try breathing exercise', 'Practice 5-4-3-2-1 grounding', 'Explore anxiety resources');
    }
    if (s.includes('sad') || s.includes('depressed') || s.includes('down')) {
      out.push('Track your mood', 'Gratitude exercise', 'Reach out to a friend');
    }
    if (s.includes('sleep') || s.includes('insomnia') || s.includes('tired')) {
      out.push('Sleep hygiene tips', 'Sleep meditation', 'Track sleep pattern');
    }
    if (s.includes('stress') || s.includes('overwhelmed') || s.includes('pressure')) {
      out.push('Stress relief exercise', 'Mindfulness minute', 'Take a short walk');
    }
    return (out.length ? out : ['Continue conversation', 'Track current mood', 'View resources']).slice(0, 3);
  }

  analyzeSentiment(message) {
    const pos = ['happy', 'good', 'great', 'better', 'excited', 'grateful'];
    const neg = ['sad', 'bad', 'depressed', 'anxious', 'worried', 'stressed', 'angry'];
    const m = message.toLowerCase();
    const p = pos.filter(w => m.includes(w)).length;
    const n = neg.filter(w => m.includes(w)).length;
    if (p > n) return 'positive';
    if (n > p) return 'negative';
    return 'neutral';
  }

  detectCrisis(message) {
    const kw = [
      'suicide', 'suicidal', 'kill myself', 'end my life',
      'want to die', 'better off dead', 'hurt myself', 'self harm', "can't go on"
    ];
    return kw.some(k => message.toLowerCase().includes(k));
  }

  async generateSummary(messages) {
    try {
      if (!messages?.length) return 'No messages to summarize.';
      const convo = messages.map(m => `${m.role}: ${m.content}`).join('\n');
      const prompt = `Summarize this supportive mental health chat in 2–3 concise sentences, focusing on main concerns and suggested next steps:\n\n${convo}`;
      const model = getModel();
      const result = await model.generateContent({
        contents: [{ role: 'user', parts: [{ text: prompt }]}]
      });
      const raw = result.response;
      const text = pickTextFromResponse(raw) || (await raw.text()) || '';
      return text || 'Summary unavailable';
    } catch (e) {
      console.error('Summary generation error:', e?.message || e);
      return 'Summary unavailable';
    }
  }
}

module.exports = new GeminiService();