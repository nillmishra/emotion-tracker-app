import api, { setAuthToken } from './api';

export const auth = {
  async register(data) {
    const { data: res } = await api.post('/auth/register', data);
    if (res?.token) setAuthToken(res.token);
    return res;
  },
  async login(email, password) {
    const { data: res } = await api.post('/auth/login', { email, password });
    if (res?.token) setAuthToken(res.token);
    return res;
  },
  async me() {
    const { data: res } = await api.get('/auth/me');
    return res;
  },
  async logout() {
    try { await api.post('/auth/logout'); } catch (_) {}
    setAuthToken(null);
  }
};