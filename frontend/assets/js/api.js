// API communication utilities

const apiRequest = async (url, options = {}) => {
  const defaultOptions = {
    headers: getAuthHeaders(),
    ...options
  };

  try {
    const response = await fetch(url, defaultOptions);
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'An error occurred');
    }

    return data;
  } catch (error) {
    throw error;
  }
};

const api = {
  get: (url) => apiRequest(url, { method: 'GET' }),
  post: (url, body) => apiRequest(url, {
    method: 'POST',
    body: JSON.stringify(body)
  }),
  put: (url, body) => apiRequest(url, {
    method: 'PUT',
    body: JSON.stringify(body)
  }),
  delete: (url) => apiRequest(url, { method: 'DELETE' })
};

