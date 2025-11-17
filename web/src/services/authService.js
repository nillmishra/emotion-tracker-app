import api from './api'

export const authService = {
  // Register new user
  register: async (userData) => {
    try {
      const response = await api.post('/auth/register', userData)
      if (response.token) {
        localStorage.setItem('token', response.token)
      }
      return response
    } catch (error) {
      throw error.response?.data || { message: 'Registration failed' }
    }
  },

  // Login user
  login: async (email, password) => {
    try {
      const response = await api.post('/auth/login', { email, password })
      if (response.token) {
        localStorage.setItem('token', response.token)
      }
      return response
    } catch (error) {
      throw error.response?.data || { message: 'Login failed' }
    }
  },

  // Logout user
  logout: async () => {
    try {
      await api.post('/auth/logout')
      localStorage.removeItem('token')
    } catch (error) {
      console.error('Logout error:', error)
      localStorage.removeItem('token')
    }
  },

  // Get current user
  getCurrentUser: async () => {
    try {
      const response = await api.get('/user/profile')
      return response
    } catch (error) {
      throw error.response?.data || { message: 'Failed to get user' }
    }
  },

  // Update profile
  updateProfile: async (userData) => {
    try {
      const response = await api.put('/user/profile', userData)
      return response
    } catch (error) {
      throw error.response?.data || { message: 'Failed to update profile' }
    }
  },
}