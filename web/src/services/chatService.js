import api from './api';

export const chatService = {
  async sendMessage(message, conversationId = null) {
    const { data } = await api.post('/chat/message', { message, conversationId });
    return data;
  }
};