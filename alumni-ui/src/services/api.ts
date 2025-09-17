// import axios from 'axios';


// const api = axios.create({
// baseURL: import.meta.env.VITE_API_BASE_URL + '/api',
// withCredentials: true, // if using cookies
// });


// api.interceptors.request.use((config) => {
// // attach token if stored in memory store
// const token = localStorage.getItem('accessToken');
// if (token && config.headers) config.headers.Authorization = `Bearer ${token}`;
// return config;
// });


// api.interceptors.response.use(
// (res) => res,
// async (error) => {
// // handle 401 refresh token flow here
// return Promise.reject(error);
// }
// );


// export default api;




import axios from 'axios'


const api = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8080',
    withCredentials: true,
})


export default api