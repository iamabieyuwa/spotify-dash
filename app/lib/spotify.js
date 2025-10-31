import axios from "axios";
const baseURL = 'https://api.spotify.com/v1';
const api = axios.create({baseURL})
api.interceptors.request.use(config => {
    const token = localStorage.getItem('spotify_access_token');
    if (token){
        config.headers['Authorization'] = `Bearer ${token}`
    }
    return config;
})
export default api;