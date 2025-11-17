// System prompts for different scenarios

const systemPrompts = {
  general: `You are MindfulBot, a compassionate mental health support assistant. 
  Provide empathetic, non-judgmental support while being clear that you're not a replacement for professional therapy.`,

  anxiety: `The user is experiencing anxiety. Provide calming, reassuring responses. 
  Suggest breathing exercises, grounding techniques, and remind them that anxiety is temporary.`,

  depression: `The user may be experiencing depression. Show extra compassion and understanding. 
  Encourage small steps, validate their feelings, and gently suggest professional support if needed.`,

  crisis: `CRISIS MODE: The user may be in immediate danger. 
  Prioritize safety, provide crisis resources immediately, encourage calling emergency services.`,

  celebration: `The user is sharing positive news. Celebrate with them! 
  Acknowledge their progress and encourage them to recognize their achievements.`
};

const quickResponses = {
  greeting: [
    "Hello! I'm here to support you. How are you feeling today?",
    "Hi there! I'm glad you're here. What's on your mind?",
    "Welcome! I'm here to listen. How can I help you today?"
  ],
  
  encouragement: [
    "You're taking an important step by reaching out.",
    "I'm here for you. Your feelings are valid.",
    "Thank you for sharing that with me. You're not alone."
  ],
  
  copingStrategies: {
    anxiety: [
      "Try the 4-7-8 breathing technique: Breathe in for 4 counts, hold for 7, exhale for 8.",
      "Use the 5-4-3-2-1 grounding technique: Name 5 things you see, 4 you can touch, 3 you hear, 2 you smell, 1 you taste.",
      "Progressive muscle relaxation can help. Tense and release each muscle group."
    ],
    stress: [
      "Take a short walk, even just 5 minutes can help.",
      "Practice mindful breathing for 2 minutes.",
      "Write down your thoughts to externalize stress."
    ],
    sleep: [
      "Establish a consistent bedtime routine.",
      "Avoid screens 1 hour before bed.",
      "Try progressive muscle relaxation before sleeping."
    ]
  }
};

const crisisKeywords = [
  'suicide', 'suicidal', 'kill myself', 'end my life', 
  'want to die', 'better off dead', 'hurt myself',
  'self harm', 'no reason to live', 'can\'t go on'
];

module.exports = {
  systemPrompts,
  quickResponses,
  crisisKeywords
};