// import axios from 'axios';
// import tokenService from '../utils/tokenService';

// const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api/';

// const api = axios.create({
//   baseURL: API_BASE_URL,
// });

// let isRefreshing = false;
// let failedQueue = [];

// const processQueue = (error, token = null) => {
//   failedQueue.forEach(({ resolve, reject }) => {
//     if (token) {
//       resolve(token);
//     } else {
//       reject(error);
//     }
//   });
//   failedQueue = [];
// };

// api.interceptors.request.use(
//   (config) => {
//     const token = tokenService.getAccessToken();
//     if (token) {
//       config.headers.Authorization = `Bearer ${token}`;
//     }
//     return config;
//   },
//   (error) => Promise.reject(error),
// );

// api.interceptors.response.use(
//   (response) => response,
//   async (error) => {
//     const originalRequest = error.config;
//     if (
//       error?.response?.status === 401 &&
//       !originalRequest._retry &&
//       tokenService.getRefreshToken()
//     ) {
//       if (isRefreshing) {
//         return new Promise((resolve, reject) => {
//           failedQueue.push({
//             resolve,
//             reject,
//           });
//         })
//           .then((token) => {
//             originalRequest.headers.Authorization = `Bearer ${token}`;
//             return api(originalRequest);
//           })
//           .catch((err) => Promise.reject(err));
//       }

//       originalRequest._retry = true;
//       isRefreshing = true;

//       try {
//         const response = await axios.post(
//           `${API_BASE_URL}auth/token/refresh/`,
//           {
//             refresh: tokenService.getRefreshToken(),
//           },
//         );
//         const { access, refresh } = response.data;
//         tokenService.setTokens({ access, refresh: refresh || tokenService.getRefreshToken() });
//         api.defaults.headers.common.Authorization = `Bearer ${access}`;
//         processQueue(null, access);
//         return api(originalRequest);
//       } catch (refreshError) {
//         processQueue(refreshError, null);
//         tokenService.clearTokens();
//         return Promise.reject(refreshError);
//       } finally {
//         isRefreshing = false;
//       }
//     }

//     return Promise.reject(error);
//   },
// );

// export default api;



// import axios from 'axios';
// import tokenService} from '../utils/tokenService.js';

// const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api/';

// const api = axios.create({ baseURL: API_BASE_URL });

// let isRefreshing = false;
// let failedQueue = [];

// const processQueue = (error, token = null) => {
//   failedQueue.forEach(({ resolve, reject }) => {
//     if (token) resolve(token);
//     else reject(error);
//   });
//   failedQueue = [];
// };

// api.interceptors.request.use(
//   (config) => {
//     const token = tokenService.getAccessToken();
//     if (token) config.headers.Authorization = `Bearer ${token}`;
//     return config;
//   },
//   (error) => Promise.reject(error)
// );

// api.interceptors.response.use(
//   (response) => response,
//   async (error) => {
//     const originalRequest = error.config;

//     if (
//       error?.response?.status === 401 &&
//       !originalRequest._retry &&
//       tokenService.getRefreshToken()
//     ) {
//       if (isRefreshing) {
//         return new Promise((resolve, reject) => {
//           failedQueue.push({ resolve, reject });
//         })
//           .then((token) => {
//             originalRequest.headers.Authorization = `Bearer ${token}`;
//             return api(originalRequest);
//           })
//           .catch((err) => Promise.reject(err));
//       }

//       originalRequest._retry = true;
//       isRefreshing = true;

//       try {
//         const { data } = await axios.post(`${API_BASE_URL}auth/token/refresh/`, {
//           refresh: tokenService.getRefreshToken(),
//         });
//         tokenService.setTokens({
//           access: data.access,
//           refresh: data.refresh || tokenService.getRefreshToken(),
//         });
//         api.defaults.headers.common.Authorization = `Bearer ${data.access}`;
//         processQueue(null, data.access);
//         return api(originalRequest);
//       } catch (refreshError) {
//         processQueue(refreshError, null);
//         tokenService.clearTokens();
//         return Promise.reject(refreshError);
//       } finally {
//         isRefreshing = false;
//       }
//     }

//     return Promise.reject(error);
//   }
// );

// export default api;

// import axios from 'axios';
// import tokenService from '../utils/tokenService.js';

// const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api/';

// const api = axios.create({ baseURL: API_BASE_URL });

// let isRefreshing = false;
// let failedQueue = [];

// const processQueue = (error, token = null) => {
//   failedQueue.forEach(({ resolve, reject }) => {
//     if (token) resolve(token);
//     else reject(error);
//   });
//   failedQueue = [];
// };

// api.interceptors.request.use(config => {
//   const token = tokenService.getAccessToken();
//   if (token) config.headers.Authorization = `Bearer ${token}`;
//   return config;
// });

// api.interceptors.response.use(
//   res => res,
//   async error => {
//     const originalRequest = error.config;
//     if (error.response?.status === 401 && !originalRequest._retry && tokenService.getRefreshToken()) {
//       if (isRefreshing) {
//         return new Promise((resolve, reject) => {
//           failedQueue.push({ resolve, reject });
//         })
//           .then(token => {
//             originalRequest.headers.Authorization = `Bearer ${token}`;
//             return api(originalRequest);
//           })
//           .catch(err => Promise.reject(err));
//       }

//       originalRequest._retry = true;
//       isRefreshing = true;

//       try {
//         const { data } = await axios.post(`${API_BASE_URL}auth/token/refresh/`, {
//           refresh: tokenService.getRefreshToken(),
//         });

//         tokenService.setTokens({
//           access: data.access,
//           refresh: data.refresh || tokenService.getRefreshToken(),
//         });

//         api.defaults.headers.common.Authorization = `Bearer ${data.access}`;
//         processQueue(null, data.access);

//         return api(originalRequest);
//       } catch (refreshError) {
//         processQueue(refreshError, null);
//         tokenService.clearTokens();
//         return Promise.reject(refreshError);
//       } finally {
//         isRefreshing = false;
//       }
//     }

//     return Promise.reject(error);
//   }
// );

// export default api;


// import axios from 'axios';
// import tokenService from '../utils/tokenService.js';

// const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api/';

// const api = axios.create({ baseURL: API_BASE_URL });

// api.interceptors.request.use(config => {
//   const token = tokenService.getAccessToken();
//   if (token) config.headers.Authorization = `Bearer ${token}`;
//   return config;
// });

// export default api;

// import axios from 'axios';
// import tokenService from '../utils/tokenService.js';

// const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api/';

// // Create axios instance
// const api = axios.create({
//   baseURL: API_BASE_URL,
//   headers: { 'Content-Type': 'application/json' },
// });

// // ===== JWT Auto-Refresh Setup =====
// let isRefreshing = false;
// let failedQueue = [];

// const processQueue = (error, token = null) => {
//   failedQueue.forEach(({ resolve, reject }) => {
//     if (token) resolve(token);
//     else reject(error);
//   });
//   failedQueue = [];
// };

// // Request interceptor: attach access token
// api.interceptors.request.use(
//   (config) => {
//     const token = tokenService.getAccessToken();
//     if (token) config.headers.Authorization = `Bearer ${token}`;
//     return config;
//   },
//   (error) => Promise.reject(error)
// );

// // Response interceptor: handle 401 and refresh token
// api.interceptors.response.use(
//   (response) => response,
//   async (error) => {
//     const originalRequest = error.config;

//     if (
//       error?.response?.status === 401 &&
//       !originalRequest._retry &&
//       tokenService.getRefreshToken()
//     ) {
//       if (isRefreshing) {
//         return new Promise((resolve, reject) => {
//           failedQueue.push({ resolve, reject });
//         })
//           .then((token) => {
//             originalRequest.headers.Authorization = `Bearer ${token}`;
//             return api(originalRequest);
//           })
//           .catch((err) => Promise.reject(err));
//       }

//       originalRequest._retry = true;
//       isRefreshing = true;

//       try {
//         const response = await axios.post(`${API_BASE_URL}auth/token/refresh/`, {
//           refresh: tokenService.getRefreshToken(),
//         });

//         const { access, refresh } = response.data;

//         tokenService.setTokens({
//           access,
//           refresh: refresh || tokenService.getRefreshToken(),
//         });

//         api.defaults.headers.common.Authorization = `Bearer ${access}`;
//         processQueue(null, access);

//         originalRequest.headers.Authorization = `Bearer ${access}`;
//         return api(originalRequest);
//       } catch (refreshError) {
//         processQueue(refreshError, null);
//         tokenService.clearTokens(); // logout user
//         return Promise.reject(refreshError);
//       } finally {
//         isRefreshing = false;
//       }
//     }

//     return Promise.reject(error);
//   }
// );

// export default api;


import axios from 'axios';
import tokenService from '../utils/tokenService.js';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api/';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: { 'Content-Type': 'application/json' },
});

let isRefreshing = false;
let failedQueue = [];

const processQueue = (error, token = null) => {
  failedQueue.forEach(({ resolve, reject }) => {
    if (token) resolve(token);
    else reject(error);
  });
  failedQueue = [];
};

api.interceptors.request.use(config => {
  const token = tokenService.getAccessToken();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  response => response,
  async error => {
    const originalRequest = error.config;

    if (error?.response?.status === 401 && !originalRequest._retry && tokenService.getRefreshToken()) {
      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject });
        })
          .then(token => {
            originalRequest.headers.Authorization = `Bearer ${token}`;
            return api(originalRequest);
          })
          .catch(err => Promise.reject(err));
      }

      originalRequest._retry = true;
      isRefreshing = true;

      try {
        const response = await axios.post(`${API_BASE_URL}auth/token/refresh/`, {
          refresh: tokenService.getRefreshToken(),
        });

        const { access, refresh } = response.data;
        tokenService.setTokens({ access, refresh: refresh || tokenService.getRefreshToken() });
        api.defaults.headers.common.Authorization = `Bearer ${access}`;
        processQueue(null, access);

        originalRequest.headers.Authorization = `Bearer ${access}`;
        return api(originalRequest);
      } catch (refreshError) {
        processQueue(refreshError, null);
        tokenService.clearTokens();
        return Promise.reject(refreshError);
      } finally {
        isRefreshing = false;
      }
    }

    return Promise.reject(error);
  }
);

export default api;
