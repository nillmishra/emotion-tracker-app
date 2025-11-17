import api from './api'

export const moodService = {
  // Create mood entry
  createMoodEntry: async (moodData) => {
    try {
      const response = await api.post('/mood/entry', moodData)
      return response
    } catch (error) {
      throw error.response?.data || { message: 'Failed to save mood' }
    }
  },

  // Get mood entries
  getMoodEntries: async (startDate, endDate, limit = 30) => {
    try {
      const response = await api.get('/mood/entries', {
        params: { startDate, endDate, limit },
      })
      return response
    } catch (error) {
      throw error.response?.data || { message: 'Failed to get mood entries' }
    }
  },

  // Get mood analytics
  getMoodAnalytics: async (period = '30') => {
    try {
      const response = await api.get('/mood/analytics', {
        params: { period },
      })
      return response
    } catch (error) {
      throw error.response?.data || { message: 'Failed to get analytics' }
    }
  },

  // Update mood entry
  updateMoodEntry: async (entryId, moodData) => {
    try {
      const response = await api.put(`/mood/entry/${entryId}`, moodData)
      return response
    } catch (error) {
      throw error.response?.data || { message: 'Failed to update mood' }
    }
  },

  // Delete mood entry
  deleteMoodEntry: async (entryId) => {
    try {
      const response = await api.delete(`/mood/entry/${entryId}`)
      return response
    } catch (error) {
      throw error.response?.data || { message: 'Failed to delete mood' }
    }
  },
}