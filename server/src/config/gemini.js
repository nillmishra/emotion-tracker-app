// server/src/config/gemini.js
const { GoogleGenerativeAI } = require('@google/generative-ai');

// Check API key
if (!process.env.GEMINI_API_KEY) {
  console.error('❌ GEMINI_API_KEY is not set in environment variables!');
  console.error('   Add GEMINI_API_KEY=your_key to your .env file');
}

// Initialize only if API key exists
const genAI = process.env.GEMINI_API_KEY 
  ? new GoogleGenerativeAI(process.env.GEMINI_API_KEY) 
  : null;

// State
let selectedModel = null;
let modelInstance = null;
let initializationError = null;
let isInitialized = false;

async function listModels() {
  if (!process.env.GEMINI_API_KEY) {
    throw new Error('GEMINI_API_KEY not configured');
  }

  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1/models?key=${process.env.GEMINI_API_KEY}`
    );
    
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error?.message || 'Failed to list models');
    }
    
    const data = await response.json();
    return (data.models || [])
      .filter(m => m.supportedGenerationMethods?.includes('generateContent'))
      .map(m => m.name);
  } catch (error) {
    console.error('❌ Failed to list models:', error.message);
    throw error;
  }
}

async function initialize() {
  if (isInitialized && modelInstance) {
    console.log('✅ Gemini already initialized');
    return true;
  }

  console.log('\n🔄 Initializing Gemini API...');
  
  if (!process.env.GEMINI_API_KEY) {
    initializationError = 'GEMINI_API_KEY not configured';
    throw new Error(initializationError);
  }
  
  console.log(`   API Key: ${process.env.GEMINI_API_KEY.substring(0, 10)}...`);
  
  try {
    // Get available models
    const models = await listModels();
    console.log(`   Available models: ${models.length}`);
    
    if (models.length === 0) {
      throw new Error('No models available for this API key');
    }
    
    // Select model (prefer flash for speed)
    // In the initialize() function, change the preferred models order:
const preferred = [
  'models/gemini-1.5-flash-exp',  // Higher free limits
  'models/gemini-1.5-flash',     // Fallback
  'models/gemini-1.5-pro-exp',
  'models/gemini-1.5-pro',
  'models/gemini-pro'
];
    
    selectedModel = preferred.find(m => models.includes(m));
    
    if (!selectedModel) {
      // Try without prefix
      const preferredShort = ['gemini-1.5-flash', 'gemini-1.5-pro', 'gemini-pro'];
      for (const short of preferredShort) {
        const found = models.find(m => m.includes(short));
        if (found) {
          selectedModel = found;
          break;
        }
      }
    }
    
    if (!selectedModel) {
      selectedModel = models[0];
    }
    
    console.log(`   Selected: ${selectedModel}`);
    
    // Create model instance - remove "models/" prefix for SDK
    const modelName = selectedModel.replace('models/', '');
    modelInstance = genAI.getGenerativeModel({ 
      model: modelName,
      generationConfig: {
        temperature: 0.7,
        topK: 40,
        topP: 0.95,
        maxOutputTokens: 1024,
      }
    });
    
    // Test the model
    console.log('   Testing connection...');
    const result = await modelInstance.generateContent('Reply with just: OK');
    const response = result.response.text();
    console.log(`   Test response: "${response.trim()}"`);
    
    isInitialized = true;
    initializationError = null;
    console.log(`✅ Gemini API ready: ${selectedModel}\n`);
    return true;
    
  } catch (error) {
    console.error('❌ Gemini initialization failed:', error.message);
    selectedModel = null;
    modelInstance = null;
    isInitialized = false;
    initializationError = error.message;
    throw error;
  }
}

// Alias for testConnection
async function testConnection() {
  return initialize();
}

function getModel() {
  if (!modelInstance) {
    throw new Error(initializationError || 'Gemini not initialized. Server may still be starting up.');
  }
  return modelInstance;
}

function isReady() {
  return isInitialized && modelInstance !== null;
}

function getModelName() {
  return selectedModel;
}

function getError() {
  return initializationError;
}

// Export listModels for the routes
async function listSupportedModels() {
  return listModels();
}

module.exports = {
  initialize,
  testConnection,  // Added this export
  getModel,
  isReady,
  getModelName,
  getError,
  listSupportedModels  // Added this export
};