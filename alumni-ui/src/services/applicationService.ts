import api from './api'


export const applyToJob = (jobId: number, payload: any) => api.post(`/jobs/${jobId}/apply`, payload).then(res => res.data)
export const getMyApplications = () => api.get('/applications/me').then(res => res.data)