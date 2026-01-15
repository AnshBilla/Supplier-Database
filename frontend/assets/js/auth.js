// Authentication logic

const isAuthenticated = () => {
  return !!getToken();
};

const checkAuth = () => {
  if (!isAuthenticated()) {
    window.location.href = '/index.html';
    return false;
  }
  return true;
};

const login = async (email, password) => {
  try {
    const response = await api.post(API_ENDPOINTS.auth.login, { email, password });
    if (response.success && response.token) {
      setToken(response.token);
      return { success: true, user: response.user };
    }
    throw new Error('Login failed');
  } catch (error) {
    return { success: false, error: error.message };
  }
};

const register = async (email, password) => {
  try {
    const response = await api.post(API_ENDPOINTS.auth.register, { email, password });
    if (response.success && response.token) {
      setToken(response.token);
      return { success: true, user: response.user };
    }
    throw new Error('Registration failed');
  } catch (error) {
    return { success: false, error: error.message };
  }
};

const logout = () => {
  removeToken();
  window.location.href = '/index.html';
};

const verifyToken = async () => {
  try {
    const response = await api.get(API_ENDPOINTS.auth.verify);
    return { success: true, user: response.user };
  } catch (error) {
    removeToken();
    return { success: false, error: error.message };
  }
};

