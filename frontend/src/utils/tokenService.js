// const ACCESS_TOKEN_KEY = 'lumiere_access_token';
// const REFRESH_TOKEN_KEY = 'lumiere_refresh_token';

// export const tokenService = {
//   getAccessToken() {
//     return localStorage.getItem(ACCESS_TOKEN_KEY);
//   },
//   getRefreshToken() {
//     return localStorage.getItem(REFRESH_TOKEN_KEY);
//   },
//   setTokens({ access, refresh }) {
//     if (access) {
//       localStorage.setItem(ACCESS_TOKEN_KEY, access);
//     }
//     if (refresh) {
//       localStorage.setItem(REFRESH_TOKEN_KEY, refresh);
//     }
//   },
//   clearTokens() {
//     localStorage.removeItem(ACCESS_TOKEN_KEY);
//     localStorage.removeItem(REFRESH_TOKEN_KEY);
//   },
// };

// // export default tokenService;
// const ACCESS_TOKEN_KEY = 'lumiere_access_token';
// const REFRESH_TOKEN_KEY = 'lumiere_refresh_token';

// const tokenService = {
//   getAccessToken() {
//     return localStorage.getItem(ACCESS_TOKEN_KEY);
//   },
//   getRefreshToken() {
//     return localStorage.getItem(REFRESH_TOKEN_KEY);
//   },
//   setTokens({ access, refresh }) {
//     if (access) localStorage.setItem(ACCESS_TOKEN_KEY, access);
//     if (refresh) localStorage.setItem(REFRESH_TOKEN_KEY, refresh);
//   },
//   clearTokens() {
//     localStorage.removeItem(ACCESS_TOKEN_KEY);
//     localStorage.removeItem(REFRESH_TOKEN_KEY);
//   },
// };

// export default tokenService;
const ACCESS_TOKEN_KEY = 'access';
const REFRESH_TOKEN_KEY = 'refresh';

export default {
  setTokens: ({ access, refresh }) => {
    localStorage.setItem(ACCESS_TOKEN_KEY, access);
    localStorage.setItem(REFRESH_TOKEN_KEY, refresh);
  },
  getAccessToken: () => localStorage.getItem(ACCESS_TOKEN_KEY),
  getRefreshToken: () => localStorage.getItem(REFRESH_TOKEN_KEY),
  clearTokens: () => {
    localStorage.removeItem(ACCESS_TOKEN_KEY);
    localStorage.removeItem(REFRESH_TOKEN_KEY);
  },
};
