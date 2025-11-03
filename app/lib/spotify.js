import axios from "axios";
const baseURL = 'https://api.spotify.com/v1';
const api = axios.create({ baseURL });

api.interceptors.request.use(config => {
    const token = localStorage.getItem('spotify_access_token');
    if (token){
        config.headers['Authorization'] = `Bearer ${token}`;
    }
    return config;
});

api.interceptors.response.use(
  
  (response) => response, 

  async (error) => {
    const originalRequest = error.config;
    if (error.response.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true; 
      try {
        const refreshToken = localStorage.getItem('spotify_refresh_token');
        
        const response = await axios.post('/api/refresh', { refresh_token: refreshToken });
        
        const { access_token } = response.data;

        localStorage.setItem('spotify_access_token', access_token);

        api.defaults.headers.common['Authorization'] = `Bearer ${access_token}`;
        originalRequest.headers['Authorization'] = `Bearer ${access_token}`;

        return api(originalRequest);

      } catch (refreshError) {
        return Promise.reject(refreshError);
      }
    }
    return Promise.reject(error);
  }
);

export default api;