import api from './api'


export const getMySkills = () => api.get('/identity/me/skills').then(res => res.data)
export const addSkill = (payload: { name: string }) => api.post('/identity/me/skills', payload).then(res => res.data)

