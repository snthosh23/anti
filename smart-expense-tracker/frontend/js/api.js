// Unified REST API Utility
const API = {
  async fetchWithAuth(url, options = {}) {
    const token = Auth.getToken();
    const headers = {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,
      ...(options.headers || {})
    };

    const response = await fetch(url, { ...options, headers });
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || 'API Request failed');
    }
    return data;
  },

  async getTransactions(filters = {}) {
    const params = new URLSearchParams();
    if (filters.type) params.append('type', filters.type);
    if (filters.category) params.append('category', filters.category);
    if (filters.search) params.append('search', filters.search);
    
    const url = `${CONFIG.API_BASE_URL}/transactions?${params.toString()}`;
    return this.fetchWithAuth(url);
  },

  async addTransaction(tx) {
    const url = `${CONFIG.API_BASE_URL}/transactions`;
    return this.fetchWithAuth(url, {
      method: 'POST',
      body: JSON.stringify(tx)
    });
  },

  async updateTransaction(id, tx) {
    const url = `${CONFIG.API_BASE_URL}/transactions/${id}`;
    return this.fetchWithAuth(url, {
      method: 'PUT',
      body: JSON.stringify(tx)
    });
  },

  async deleteTransaction(id) {
    const url = `${CONFIG.API_BASE_URL}/transactions/${id}`;
    return this.fetchWithAuth(url, {
      method: 'DELETE'
    });
  },

  async getBudgets(month) {
    const url = `${CONFIG.API_BASE_URL}/budgets?month=${month || ''}`;
    return this.fetchWithAuth(url);
  },

  async setBudget(budget) {
    const url = `${CONFIG.API_BASE_URL}/budgets`;
    return this.fetchWithAuth(url, {
      method: 'POST',
      body: JSON.stringify(budget)
    });
  },

  async getMonthlyReport(month) {
    const url = `${CONFIG.API_BASE_URL}/reports/monthly?month=${month || ''}`;
    return this.fetchWithAuth(url);
  },

  async getProfile() {
    const url = `${CONFIG.API_BASE_URL}/profile`;
    return this.fetchWithAuth(url);
  },

  async updateProfile(profile) {
    const url = `${CONFIG.API_BASE_URL}/profile`;
    return this.fetchWithAuth(url, {
      method: 'PUT',
      body: JSON.stringify(profile)
    });
  }
};
