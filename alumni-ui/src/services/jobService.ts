import api from './api'


export const getJobs = () => api.get('/jobs').then(res => res.data)
export const getJob = (id: number) => api.get(`/jobs/${id}`).then(res => res.data)