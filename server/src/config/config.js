module.exports = {
  // Environment
  env: process.env.NODE_ENV || 'development',
  port: process.env.PORT || 5000,
  
  // Database
  mongoUri: process.env.MONGODB_URI,
  
  // JWT
  jwtSecret: process.env.JWT_SECRET,
  jwtExpire: process.env.JWT_EXPIRE || '7d',
  
  // Google Gemini (Changed from OpenAI)
  geminiApiKey: process.env.GEMINI_API_KEY,
  
  // Client
  clientUrl: process.env.CLIENT_URL || 'http://localhost:3000',
  
  // Rate Limiting
  rateLimitWindow: parseInt(process.env.RATE_LIMIT_WINDOW_MS) || 900000,
  rateLimitMax: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS) || 100,
  
  // Email
  email: {
    service: process.env.EMAIL_SERVICE,
    user: process.env.EMAIL_USER,
    password: process.env.EMAIL_PASSWORD,
    from: process.env.EMAIL_FROM
  },
  
  // Emergency
  emergency: {
    hotline: process.env.EMERGENCY_HOTLINE || '988',
    textLine: process.env.EMERGENCY_TEXT || '741741'
  },
  
  // Features
  features: {
    emailNotifications: process.env.ENABLE_EMAIL === 'true',
    analytics: process.env.ENABLE_ANALYTICS === 'true'
  }
};