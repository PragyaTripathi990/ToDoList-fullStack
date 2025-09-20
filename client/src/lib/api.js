import axios from 'axios'

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000',
  withCredentials: true
})

export const Auth = {
  signup: (data) => api.post('/api/auth/signup', data),
  signin: (data) => api.post('/api/auth/signin', data),
  logout: () => api.post('/api/auth/logout')
}

export const TasksApi = {
  list: () => api.get('/api/tasks'),
  create: (data) => api.post('/api/tasks', data),
  update: (id, data) => api.put(`/api/tasks/${id}`, data),
  remove: (id) => api.delete(`/api/tasks/${id}`)
}


