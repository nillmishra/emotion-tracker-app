import { chatService } from '../services/chatService';

const sendMessage = async () => {
  if (!inputMessage.trim()) return;

  const userMessage = { id: Date.now(), text: inputMessage, sender: 'user', timestamp: new Date() };
  setMessages(prev => [...prev, userMessage]);
  setInputMessage('');
  setIsTyping(true);

  try {
    const res = await chatService.sendMessage(userMessage.text, conversationId);
    console.log('CHAT API RES:', res); // Add this for debugging

    if (res.conversationId) setConversationId(res.conversationId);

    const botMessage = {
      id: Date.now() + 1,
      text: res.message || "I couldn’t fetch a response right now. Please try again.",
      sender: 'bot',
      timestamp: new Date(),
      suggestedActions: res.suggestedActions || []
    };
    setMessages(prev => [...prev, botMessage]);
  } catch (err) {
    console.error('Chat send error:', err?.response?.data || err.message);
    const fallback = err?.response?.data?.message || "I'm having trouble responding right now. Please try again.";
    setMessages(prev => [...prev, { id: Date.now() + 1, text: fallback, sender: 'bot', timestamp: new Date() }]);
  } finally {
    setIsTyping(false);
  }
};