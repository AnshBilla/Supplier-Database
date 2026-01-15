// API Configuration
// Use relative URL when frontend is served from the same origin as backend
const API_BASE_URL = window.location.origin + '/api';

// API Endpoints
const API_ENDPOINTS = {
  auth: {
    register: `${API_BASE_URL}/auth/register`,
    login: `${API_BASE_URL}/auth/login`,
    verify: `${API_BASE_URL}/auth/verify`
  },
  suppliers: {
    list: `${API_BASE_URL}/suppliers`,
    detail: (id) => `${API_BASE_URL}/suppliers/${id}`,
    contacts: (supplierId) => `${API_BASE_URL}/suppliers/${supplierId}/contacts`,
    products: (supplierId) => `${API_BASE_URL}/suppliers/${supplierId}/products`
  },
  contacts: {
    detail: (id) => `${API_BASE_URL}/contacts/${id}`
  },
  products: {
    detail: (id) => `${API_BASE_URL}/products/${id}`
  }
};

// Token management
const TOKEN_KEY = 'supplier_management_token';

const getToken = () => {
  return localStorage.getItem(TOKEN_KEY);
};

const setToken = (token) => {
  localStorage.setItem(TOKEN_KEY, token);
};

const removeToken = () => {
  localStorage.removeItem(TOKEN_KEY);
};

const getAuthHeaders = () => {
  const token = getToken();
  return {
    'Content-Type': 'application/json',
    ...(token && { 'Authorization': `Bearer ${token}` })
  };
};

