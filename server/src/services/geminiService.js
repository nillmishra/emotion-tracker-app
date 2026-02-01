// server/src/services/geminiService.js
const { getModel, isReady, getModelName, initialize, getRateLimitInfo } = require('../config/gemini');

class GeminiService {
  constructor() {
    this.systemPrompt = `You are MindfulBot, a compassionate mental health support assistant.

Guidelines:
- Be empathetic, warm, and non-judgmental
- Keep responses concise (2-3 paragraphs)
- Never diagnose or give medical advice
- Encourage professional help for serious concerns
- Use occasional emojis for warmth 💜
- Validate feelings and provide hope
- Suggest healthy coping strategies when appropriate`;

    // Fallback responses for when API is unavailable
    this.fallbackResponses = {
      greeting: "Hello! I'm here to listen and support you. How are you feeling today? I'm here for whatever you'd like to share. 💜",
      anxiety: "I hear that you're feeling anxious. That's completely valid. Try taking slow, deep breaths - breathe in for 4 counts, hold for 4, and exhale for 6. Grounding yourself in the present moment can help. Would you like to tell me more about what's on your mind? 💜",
      sad: "I'm sorry you're feeling down. Your feelings are valid, and it's okay to not be okay sometimes. Remember that these feelings are temporary. Is there something specific that's weighing on you? I'm here to listen. 💜",
      stress: "Feeling stressed can be overwhelming. It might help to break down what you're facing into smaller, manageable pieces. What's the main thing causing you stress right now? Sometimes talking about it can help lighten the load. 💜",
      lonely: "Feeling lonely is really difficult. Please know that you're not alone in feeling this way. Connection is a basic human need. Is there someone you could reach out to, even just for a brief chat? I'm here with you right now. 💜",
      sleep: "Sleep troubles can really affect how we feel. Some things that might help: keeping a consistent bedtime, limiting screens before bed, and creating a calm sleep environment. Have you noticed any patterns with your sleep issues? 💜",
      angry: "It sounds like you're feeling angry. That's a valid emotion - anger often signals that something important to us has been affected. Would you like to talk about what's making you feel this way? Sometimes expressing it helps. 💜",
      general: "Thank you for sharing with me. I'm here to listen and support you without judgment. Sometimes just expressing what we're going through can help. Would you like to tell me more about how you're feeling? 💜"
    };
  }

  async getChatResponse(userMessage, history = []) {
    // Check rate limit status first
    const rateLimitInfo = getRateLimitInfo();
    if (rateLimitInfo.limited) {
      console.log(`⏳ Rate limited for ${rateLimitInfo.retryAfterSeconds}s, using fallback`);
      return this.getFallbackResponse(userMessage);
    }

    // Try to initialize if not ready
    if (!isReady()) {
      console.log('🔄 Gemini not ready, attempting to initialize...');
      try {
        await initialize();
      } catch (initError) {
        console.log('⚠️ Initialization failed, using fallback response');
        // DON'T throw - just use fallback
        return this.getFallbackResponse(userMessage);
      }
    }

    // Double check after initialization attempt
    if (!isReady()) {
      console.log('⚠️ Still not ready after init, using fallback');
      return this.getFallbackResponse(userMessage);
    }

    try {
      // Build conversation prompt
      let prompt = `${this.systemPrompt}\n\n`;
      
      // Add conversation history
      for (const msg of history.slice(-10)) {
        const role = msg.role === 'assistant' ? 'MindfulBot' : 'User';
        prompt += `${role}: ${msg.content}\n`;
      }
      
      prompt += `User: ${userMessage}\nMindfulBot:`;

      // Call Gemini API
      console.log('🚀 Calling Gemini API...');
      const model = getModel();
      
      const result = await model.generateContent({
        contents: [{ role: 'user', parts: [{ text: prompt }] }]
      });

      const response = result.response;
      const text = response.text();

      if (!text || text.trim().length === 0) {
        throw new Error('Empty response from Gemini API');
      }

      console.log('✅ Gemini API response received');

      return {
        message: text.trim(),
        suggestedActions: this.getSuggestions(userMessage),
        fromAPI: true,
        model: getModelName()
      };

    } catch (error) {
      console.error('❌ Gemini API Error:', error.message);
      
      // ALWAYS use fallback on any error
      console.log('⚠️ Using fallback response due to API error');
      return this.getFallbackResponse(userMessage);
    }
  }

  getFallbackResponse(message) {
    const m = message.toLowerCase();
    let response;
    
    if (/^(hi|hello|hey|good morning|good evening|howdy)/i.test(m)) {
      response = this.fallbackResponses.greeting;
    } else if (/anxiety|anxious|worried|nervous|panic|scared|fear|terrified/.test(m)) {
      response = this.fallbackResponses.anxiety;
    } else if (/sad|depressed|down|unhappy|crying|hopeless|empty|miserable/.test(m)) {
      response = this.fallbackResponses.sad;
    } else if (/stress|overwhelmed|pressure|busy|too much|exhausted/.test(m)) {
      response = this.fallbackResponses.stress;
    } else if (/lonely|alone|isolated|no friends|nobody|friendless/.test(m)) {
      response = this.fallbackResponses.lonely;
    } else if (/sleep|insomnia|tired|can't sleep|nightmare|restless/.test(m)) {
      response = this.fallbackResponses.sleep;
    } else if (/angry|mad|furious|frustrated|irritated|annoyed/.test(m)) {
      response = this.fallbackResponses.angry;
    } else {
      response = this.fallbackResponses.general;
    }

    return {
      message: response,
      suggestedActions: this.getSuggestions(message),
      fromAPI: false,
      model: 'fallback-mode'
    };
  }

  getSuggestions(message) {
    const m = message.toLowerCase();
    
    if (/anxiety|anxious|worried|nervous|panic/.test(m)) {
      return ['Try breathing exercise', 'Grounding technique', 'Tell me more'];
    }
    if (/sad|depressed|down|unhappy|crying/.test(m)) {
      return ['Track your mood', 'Self-care ideas', 'What happened?'];
    }
    if (/stress|overwhelmed|pressure|busy/.test(m)) {
      return ['Stress relief tips', 'Take a break', 'Break it down'];
    }
    if (/sleep|insomnia|tired|exhausted/.test(m)) {
      return ['Sleep hygiene tips', 'Relaxation exercise', 'Bedtime routine'];
    }
    if (/lonely|alone|isolated/.test(m)) {
      return ['Ways to connect', 'Self-compassion', 'I understand'];
    }
    
    return ['Tell me more', 'How are you feeling?', 'I\'m here to help'];
  }

  analyzeSentiment(message) {
    const positive = ['happy', 'good', 'great', 'better', 'excited', 'grateful', 'joy', 'wonderful', 'amazing'];
    const negative = ['sad', 'bad', 'depressed', 'anxious', 'worried', 'stressed', 'angry', 'lonely', 'hurt', 'scared'];
    
    const m = message.toLowerCase();
    const posCount = positive.filter(w => m.includes(w)).length;
    const negCount = negative.filter(w => m.includes(w)).length;
    
    if (posCount > negCount) return 'positive';
    if (negCount > posCount) return 'negative';
    return 'neutral';
  }

  detectCrisis(message) {
    const crisisKeywords = [
      'suicide', 'suicidal', 'kill myself', 'end my life',
      'want to die', 'better off dead', 'hurt myself', 'self harm',
      "can't go on", 'end it all', 'no reason to live', 'kill me'
    ];
    return crisisKeywords.some(kw => message.toLowerCase().includes(kw));
  }

  async generateSummary(messages) {
    if (!messages?.length) return 'No messages to summarize.';
    if (!isReady()) return 'Summary unavailable.';

    try {
      const conversation = messages.map(m => `${m.role}: ${m.content}`).join('\n');
      const prompt = `Summarize this mental health support conversation in 2-3 sentences:\n\n${conversation}`;

      const model = getModel();
      const result = await model.generateContent({
        contents: [{ role: 'user', parts: [{ text: prompt }] }]
      });
      
      return result.response.text() || 'Summary unavailable';
    } catch (error) {
      console.error('Summary error:', error.message);
      return 'Summary unavailable.';
    }
  }

  getStatus() {
    const rateLimitInfo = getRateLimitInfo();
    return {
      ready: isReady(),
      model: getModelName(),
      rateLimited: rateLimitInfo.limited,
      retryAfter: rateLimitInfo.retryAfterSeconds || 0
    };
  }
}

module.exports = new GeminiService();