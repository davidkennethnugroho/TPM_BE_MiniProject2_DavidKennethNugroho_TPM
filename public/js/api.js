const API_BASE_URL = '/api';

const handleResponse = async (response) => {
  if (response.status === 204) return null;

  const result = await response.json();
  if (!response.ok) {
    throw new Error(result.message || 'Terjadi kesalahan pada server.');
  }
  return result.data;
};

export const fetchCategories = async () => {
  const res = await fetch(`${API_BASE_URL}/categories`);
  return handleResponse(res);
};

export const fetchItems = async (categoryId = 'ALL') => {
  const query = categoryId !== 'ALL' ? `?categoryId=${categoryId}` : '';
  const res = await fetch(`${API_BASE_URL}/items${query}`);
  return handleResponse(res);
};

export const fetchItemById = async (id) => {
  const res = await fetch(`${API_BASE_URL}/items/${id}`);
  return handleResponse(res);
};

export const createItemAPI = async (payload) => {
  const res = await fetch(`${API_BASE_URL}/items`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  return handleResponse(res);
};

export const updateItemAPI = async (id, payload) => {
  const res = await fetch(`${API_BASE_URL}/items/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  return handleResponse(res);
};

export const deleteItemAPI = async (id) => {
  const res = await fetch(`${API_BASE_URL}/items/${id}`, {
    method: 'DELETE'
  });
  return handleResponse(res);
};
