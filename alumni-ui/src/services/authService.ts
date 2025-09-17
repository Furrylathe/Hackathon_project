import api from './api'


export const requestOtp = (payload: { phoneOrEmail: string }) => {
return api.post('/identity/otp/request', payload).then(res => res.data)
}


export const verifyOtp = (payload: { phoneOrEmail: string; otp: string }) => {
return api.post('/identity/otp/verify', payload).then(res => res.data)
}