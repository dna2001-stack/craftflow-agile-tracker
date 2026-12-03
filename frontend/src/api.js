const API_BASE = import.meta.env.VITE_API_BASE || '';

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE}${path}`, {
    headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
    ...options,
  });
  if (!response.ok) {
    const errorBody = await response.json().catch(() => ({}));
    throw new Error(errorBody.message || `Request failed with status ${response.status}`);
  }
  if (response.status === 204) {
    return null;
  }
  return response.json();
}

export const fetchStories = () => request('/api/stories');
export const createStory = (payload) =>
  request('/api/stories', { method: 'POST', body: JSON.stringify(payload) });
export const updateStoryStatus = (id, status) =>
  request(`/api/stories/${id}/status`, { method: 'PATCH', body: JSON.stringify({ status }) });
export const deleteStory = (id) => request(`/api/stories/${id}`, { method: 'DELETE' });

export const fetchBugs = () => request('/api/bugs');
export const createBug = (payload) =>
  request('/api/bugs', { method: 'POST', body: JSON.stringify(payload) });
export const updateBugStatus = (id, status) =>
  request(`/api/bugs/${id}/status`, { method: 'PATCH', body: JSON.stringify({ status }) });
export const deleteBug = (id) => request(`/api/bugs/${id}`, { method: 'DELETE' });
