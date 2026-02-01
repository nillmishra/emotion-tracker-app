// src/services/chatService.js
import api from './api';

export const chatService = {
  async sendMessage(message, conversationId = null) {
    const response = await api.post('/chat/message', {
      message,
      conversationId
    });
    return response.data;
  },

  async getConversations(page = 1, limit = 10) {
    const response = await api.get('/chat/conversations', {
      params: { page, limit }
    });
    return response.data;
  },

  async getConversation(id) {
    const response = await api.get(`/chat/conversation/${id}`);
    return response.data;
  },

  async deleteConversation(id) {
    const response = await api.delete(`/chat/conversation/${id}`);
    return response.data;
  },

  async generateSummary(id) {
    const response = await api.post(`/chat/conversation/${id}/summary`);
    return response.data;
  },

  async getStatus() {
    const response = await api.get('/chat/status');
    return response.data;
  },

  async resetRateLimit() {
    const response = await api.post('/chat/reset-rate-limit');
    return response.data;
  },

  async ping() {
    const response = await api.get('/chat/ping');
    return response.data;
  }
};

export default chatService;