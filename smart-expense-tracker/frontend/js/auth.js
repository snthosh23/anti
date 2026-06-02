// Client Authentication Helper
const Auth = {
  async register(email, password, displayName, currency) {
    try {
      const res = await fetch(`${CONFIG.API_BASE_URL}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password, displayName, currency })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Registration failed');
      
      // Persist auth states locally
      localStorage.setItem('user', JSON.stringify(data.user));
      localStorage.setItem('token', data.token || 'mock-token');
      return data;
    } catch (err) {
      console.error('Registration API Error:', err);
      throw err;
    }
  },

  async login(email, password) {
    try {
      const res = await fetch(`${CONFIG.API_BASE_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Login failed');

      localStorage.setItem('user', JSON.stringify(data.user));
      localStorage.setItem('token', data.token || 'mock-token');
      return data;
    } catch (err) {
      console.error('Login API Error:', err);
      throw err;
    }
  },

  logout() {
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    window.location.href = 'index.html';
  },

  getCurrentUser() {
    const userStr = localStorage.getItem('user');
    return userStr ? JSON.parse(userStr) : null;
  },

  getToken() {
    return localStorage.getItem('token') || 'mock-token';
  },

  isAuthenticated() {
    return !!localStorage.getItem('user');
  },

  checkAuthAndRedirect() {
    if (!this.isAuthenticated()) {
      window.location.href = 'login.html';
    }
  }
};
