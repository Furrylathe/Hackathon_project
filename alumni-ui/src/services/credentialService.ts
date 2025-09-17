import api from './api'


export const uploadCredential = (formData: FormData) => api.post('/identity/credentials', formData, { headers: { 'Content-Type': 'multipart/form-data' } }).then(res => res.data)

