// import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
// import api from '../services/api';
// import tokenService from '../utils/tokenService';

// const AuthContext = createContext(undefined);

// const initialCartSummary = {
//   items: [],
//   total_items: 0,
//   total_amount: 0,
// };

// export const AuthProvider = ({ children }) => {
//   const [user, setUser] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [authLoading, setAuthLoading] = useState(false);
//   const [cartSummary, setCartSummary] = useState(initialCartSummary);
//   const [wishlistItems, setWishlistItems] = useState([]);

//   const clearState = useCallback(() => {
//     delete api.defaults.headers.common.Authorization;
//     setUser(null);
//     setCartSummary(initialCartSummary);
//     setWishlistItems([]);
//   }, []);

//   const getErrorMessage = (error) => {
//     if (error?.response?.data) {
//       const data = error.response.data;
//       if (typeof data === 'string') {
//         return data;
//       }
//       if (data?.detail) {
//         return data.detail;
//       }
//       const firstKey = Object.keys(data)[0];
//       if (firstKey) {
//         const value = data[firstKey];
//         if (Array.isArray(value)) {
//           return value.join(' ');
//         }
//         if (typeof value === 'string') {
//           return value;
//         }
//       }
//     }
//     return 'Something went wrong. Please try again.';
//   };

//   const refreshCart = useCallback(async () => {
//     try {
//       const { data } = await api.get('cart/summary/');
//       setCartSummary(data);
//     } catch (error) {
//       if (error?.response?.status === 401) {
//         tokenService.clearTokens();
//         clearState();
//       }
//     }
//   }, [clearState]);

//   const refreshWishlist = useCallback(async () => {
//     try {
//       const { data } = await api.get('wishlist/');
//       setWishlistItems(data);
//     } catch (error) {
//       if (error?.response?.status === 401) {
//         tokenService.clearTokens();
//         clearState();
//       }
//     }
//   }, [clearState]);

//   const fetchProfile = useCallback(async () => {
//     try {
//       const { data } = await api.get('dashboard/user/');
//       setUser(data.profile);
//       return data.profile;
//     } catch (error) {
//       tokenService.clearTokens();
//       clearState();
//       throw error;
//     } finally {
//       setLoading(false);
//     }
//   }, [clearState]);

//   const login = useCallback(
//     async ({ username, password }) => {
//       setAuthLoading(true);
//       try {
//         const { data } = await api.post('auth/token/', { username, password });
//         tokenService.setTokens({ access: data.access, refresh: data.refresh });
//         await fetchProfile();
//         await Promise.allSettled([refreshCart(), refreshWishlist()]);
//         return { success: true };
//       } catch (error) {
//         tokenService.clearTokens();
//         clearState();
//         throw new Error(getErrorMessage(error));
//       } finally {
//         setAuthLoading(false);
//       }
//     },
//     [clearState, fetchProfile, refreshCart, refreshWishlist],
//   );

//   const register = useCallback(
//     async (payload) => {
//       setAuthLoading(true);
//       try {
//         await api.post('auth/register/', payload);
//         return await login({ username: payload.username, password: payload.password });
//       } catch (error) {
//         throw new Error(getErrorMessage(error));
//       } finally {
//         setAuthLoading(false);
//       }
//     },
//     [login],
//   );

//   const logout = useCallback(() => {
//     tokenService.clearTokens();
//     clearState();
//   }, [clearState]);

//   useEffect(() => {
//     if (tokenService.getAccessToken()) {
//       fetchProfile()
//         .then(() => Promise.allSettled([refreshCart(), refreshWishlist()]))
//         .catch(() => {
//           /* profile fetch handles clearing state */
//         });
//     } else {
//       setLoading(false);
//     }
//   }, [fetchProfile, refreshCart, refreshWishlist]);

//   const value = useMemo(
//     () => ({
//       user,
//       isAuthenticated: Boolean(user),
//       loading,
//       authLoading,
//       cartSummary,
//       wishlistItems,
//       login,
//       register,
//       logout,
//       refreshCart,
//       refreshWishlist,
//       setCartSummary,
//       setWishlistItems,
//     }),
//     [
//       authLoading,
//       cartSummary,
//       loading,
//       login,
//       logout,
//       refreshCart,
//       refreshWishlist,
//       register,
//       user,
//       wishlistItems,
//     ],
//   );

//   return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
// };

// export const useAuth = () => {
//   const context = useContext(AuthContext);
//   if (context === undefined) {
//     throw new Error('useAuth must be used within an AuthProvider');
//   }
//   return context;
// // };
// import { createContext, useContext, useState, useCallback, useEffect, useMemo } from 'react';
// import api from '../services/api.js';
// import tokenService from '../utils/tokenService.js';

// const AuthContext = createContext();

// export const AuthProvider = ({ children }) => {
//   const [user, setUser] = useState(null);
//   const [authLoading, setAuthLoading] = useState(false);

//   const clearState = useCallback(() => {
//     delete api.defaults.headers.common.Authorization;
//     setUser(null);
//   }, []);

//   const fetchProfile = useCallback(async () => {
//     try {
//       const { data } = await api.get('dashboard/user/');
//       setUser(data.profile);
//       return data.profile;
//     } catch (err) {
//       tokenService.clearTokens();
//       clearState();
//       throw err;
//     }
//   }, [clearState]);

//   const googleLogin = useCallback(async (googleToken) => {
//     setAuthLoading(true);
//     try {
//       const { data } = await api.post('auth/google-login/', { token: googleToken });
//       tokenService.setTokens({ access: data.access, refresh: data.refresh });
//       await fetchProfile();
//     } catch (err) {
//       tokenService.clearTokens();
//       clearState();
//       throw err;
//     } finally {
//       setAuthLoading(false);
//     }
//   }, [fetchProfile, clearState]);

//   const logout = useCallback(() => {
//     tokenService.clearTokens();
//     clearState();
//   }, [clearState]);

//   const value = useMemo(() => ({
//     user,
//     isAuthenticated: Boolean(user),
//     authLoading,
//     googleLogin,
//     logout,
//   }), [user, authLoading, googleLogin, logout]);

//   useEffect(() => {
//     if (tokenService.getAccessToken()) fetchProfile().catch(() => {});
//   }, [fetchProfile]);

//   return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
// };

// export const useAuth = () => {
//   const context = useContext(AuthContext);
//   if (!context) throw new Error('useAuth must be used within AuthProvider');
//   return context;
// };

// import { createContext, useContext, useState, useCallback, useEffect, useMemo } from 'react';
// import api from '../services/api.js';
// import tokenService from '../utils/tokenService.js';

// const AuthContext = createContext();

// export const AuthProvider = ({ children }) => {
//   const [user, setUser] = useState(null);
//   const [authLoading, setAuthLoading] = useState(false);
//   const [cartSummary, setCartSummary] = useState({ items: [], total_items: 0 });
//   const [wishlistItems, setWishlistItems] = useState([]);

//   const clearState = useCallback(() => {
//     delete api.defaults.headers.common.Authorization;
//     setUser(null);
//     setCartSummary({ items: [], total_items: 0 });
//     setWishlistItems([]);
//   }, []);

//   const fetchProfile = useCallback(async () => {
//     try {
//       const { data } = await api.get('dashboard/user/');
//       setUser(data.profile);
//       return data.profile;
//     } catch (err) {
//       tokenService.clearTokens();
//       clearState();
//       throw err;
//     }
//   }, [clearState]);

//   const googleLogin = useCallback(async (googleToken) => {
//     setAuthLoading(true);
//     try {
//       const { data } = await api.post('auth/google-login/', { token: googleToken });
//       tokenService.setTokens({ access: data.access, refresh: data.refresh });
//       await fetchProfile();
//       await refreshCart();
//       await refreshWishlist();
//     } catch (err) {
//       tokenService.clearTokens();
//       clearState();
//       throw err;
//     } finally {
//       setAuthLoading(false);
//     }
//   }, [fetchProfile]);

//   const logout = useCallback(() => {
//     tokenService.clearTokens();
//     clearState();
//   }, [clearState]);

//   const refreshCart = useCallback(async () => {
//     try {
//       const { data } = await api.get('cart/');
//       setCartSummary(data);
//     } catch (err) {
//       console.error('Failed to refresh cart', err);
//     }
//   }, []);

//   const refreshWishlist = useCallback(async () => {
//     try {
//       const { data } = await api.get('wishlist/');
//       setWishlistItems(data);
//     } catch (err) {
//       console.error('Failed to refresh wishlist', err);
//     }
//   }, []);

//   const value = useMemo(() => ({
//     user,
//     isAuthenticated: Boolean(user),
//     authLoading,
//     googleLogin,
//     logout,
//     cartSummary,
//     wishlistItems,
//     refreshCart,
//     refreshWishlist,
//   }), [user, authLoading, googleLogin, logout, cartSummary, wishlistItems, refreshCart, refreshWishlist]);

//   useEffect(() => {
//     if (tokenService.getAccessToken()) fetchProfile().catch(() => {});
//   }, [fetchProfile]);

//   return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
// };

// export const useAuth = () => {
//   const context = useContext(AuthContext);
//   if (!context) throw new Error('useAuth must be used within AuthProvider');
//   return context;
// // };
// import { createContext, useContext, useState, useCallback, useEffect, useMemo } from 'react';
// import api from '../services/api.js';
// import tokenService from '../utils/tokenService.js';

// const AuthContext = createContext();

// export const AuthProvider = ({ children }) => {
//   const [user, setUser] = useState(null);
//   const [authLoading, setAuthLoading] = useState(false);
//   const [cartSummary, setCartSummary] = useState({ items: [], total_items: 0, total_amount: 0 });
//   const [wishlistItems, setWishlistItems] = useState([]);

//   const clearState = useCallback(() => {
//     delete api.defaults.headers.common.Authorization;
//     setUser(null);
//     setCartSummary({ items: [], total_items: 0, total_amount: 0 });
//     setWishlistItems([]);
//   }, []);

//   const refreshCart = useCallback(async () => {
//     try {
//       const { data } = await api.get('cart/');
//       const total_items = data.reduce((sum, item) => sum + item.quantity, 0);
//       const total_amount = data.reduce(
//         (sum, item) => sum + (item.product.discount_price ?? item.product.price) * item.quantity,
//         0
//       );
//       setCartSummary({ items: data, total_items, total_amount });
//     } catch (err) {
//       console.error('Failed to refresh cart', err);
//     }
//   }, []);

//   const refreshWishlist = useCallback(async () => {
//     try {
//       const { data } = await api.get('wishlist/');
//       setWishlistItems(data);
//     } catch (err) {
//       console.error('Failed to refresh wishlist', err);
//     }
//   }, []);

//   const fetchProfile = useCallback(async () => {
//     try {
//       const { data } = await api.get('dashboard/user/');
//       setUser(data.profile);
//       await refreshCart();
//       await refreshWishlist();
//       return data.profile;
//     } catch (err) {
//       tokenService.clearTokens();
//       clearState();
//       throw err;
//     }
//   }, [clearState, refreshCart, refreshWishlist]);

//   const register = useCallback(async (userData) => {
//     setAuthLoading(true);
//     try {
//       const { data } = await api.post('auth/register/', userData);
//       tokenService.setTokens({ access: data.access, refresh: data.refresh });
//       await fetchProfile();
//     } catch (err) {
//       throw new Error(err.response?.data?.detail || 'Registration failed');
//     } finally {
//       setAuthLoading(false);
//     }
//   }, [fetchProfile]);

//   const googleLogin = useCallback(async (googleToken) => {
//     setAuthLoading(true);
//     try {
//       const { data } = await api.post('auth/google-login/', { token: googleToken });
//       tokenService.setTokens({ access: data.access, refresh: data.refresh });
//       await fetchProfile();
//     } catch (err) {
//       tokenService.clearTokens();
//       clearState();
//       throw err;
//     } finally {
//       setAuthLoading(false);
//     }
//   }, [fetchProfile, clearState]);

//   const logout = useCallback(() => {
//     tokenService.clearTokens();
//     clearState();
//   }, [clearState]);

//   const value = useMemo(() => ({
//     user,
//     isAuthenticated: Boolean(user),
//     authLoading,
//     register,          // ✅ Added register
//     googleLogin,
//     logout,
//     cartSummary,
//     wishlistItems,
//     refreshCart,
//     refreshWishlist,
//   }), [user, authLoading, register, googleLogin, logout, cartSummary, wishlistItems, refreshCart, refreshWishlist]);

//   useEffect(() => {
//     if (tokenService.getAccessToken()) fetchProfile().catch(() => {});
//   }, [fetchProfile]);

//   return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
// };

// export const useAuth = () => {
//   const context = useContext(AuthContext);
//   if (!context) throw new Error('useAuth must be used within AuthProvider');
//   return context;
// };

import { createContext, useContext, useState, useCallback, useEffect, useMemo } from 'react';
import api from '../services/api.js';
import tokenService from '../utils/tokenService.js';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(false);
  const [cartSummary, setCartSummary] = useState({ items: [], total_items: 0, total_amount: 0 });
  const [wishlistItems, setWishlistItems] = useState([]);

  const clearState = useCallback(() => {
    delete api.defaults.headers.common.Authorization;
    setUser(null);
    setCartSummary({ items: [], total_items: 0, total_amount: 0 });
    setWishlistItems([]);
  }, []);

  const refreshCart = useCallback(async () => {
    try {
      const { data } = await api.get('cart/');
      setCartSummary({
        items: data,
        total_items: data.reduce((sum, i) => sum + i.quantity, 0),
        total_amount: data.reduce((sum, i) => sum + (i.product.discount_price ?? i.product.price) * i.quantity, 0)
      });
    } catch {}
  }, []);

  const refreshWishlist = useCallback(async () => {
    try {
      const { data } = await api.get('wishlist/');
      setWishlistItems(data);
    } catch {}
  }, []);

  const fetchProfile = useCallback(async () => {
    try {
      const { data } = await api.get('dashboard/user/');
      setUser(data.profile);
      await refreshCart();
      await refreshWishlist();
      return data.profile;
    } catch {
      tokenService.clearTokens();
      clearState();
      throw new Error('Failed to fetch profile');
    }
  }, [clearState, refreshCart, refreshWishlist]);

  const login = useCallback(async (credentials) => {
    setAuthLoading(true);
    try {
      const { data } = await api.post('auth/login/', credentials);
      tokenService.setTokens({ access: data.access, refresh: data.refresh });
      await fetchProfile();
    } finally {
      setAuthLoading(false);
    }
  }, [fetchProfile]);

  //  const register = useCallback(async (userData) => {
  //   setAuthLoading(true);
  //   try {
  //     const { data } = await api.post('auth/register/', userData);
  //     tokenService.setTokens({ access: data.access, refresh: data.refresh });
  //     await fetchProfile();
  //   } catch (err) {
  //     throw new Error(err.response?.data?.detail || 'Registration failed');
  //   } finally {
  //     setAuthLoading(false);
  //   }
  // }, [fetchProfile]);
  
  const register = useCallback(async (userData) => {
    setAuthLoading(true);
    try {
        const { data } = await api.post('auth/register/', userData);
        if (data.access && data.refresh) {
            tokenService.setTokens({ access: data.access, refresh: data.refresh });
        }
        await fetchProfile();
    } catch (err) {
        throw new Error(err.response?.data?.detail || 'Registration failed');
    } finally {
        setAuthLoading(false);
    }
}, [fetchProfile]);

  const googleLogin = useCallback(async (googleToken) => {
    setAuthLoading(true);
    try {
      const { data } = await api.post('auth/google-login/', { token: googleToken });
      tokenService.setTokens({ access: data.access, refresh: data.refresh });
      await fetchProfile();
    } finally {
      setAuthLoading(false);
    }
  }, [fetchProfile]);

  const logout = useCallback(() => {
    tokenService.clearTokens();
    clearState();
  }, [clearState]);

  const value = useMemo(() => ({
    user,
    isAuthenticated: Boolean(user),
    authLoading,
    login,
    register,
    googleLogin,
    logout,
    cartSummary,
    wishlistItems,
    refreshCart,
    refreshWishlist,
  }), [user, authLoading,register, login, googleLogin, logout, cartSummary, wishlistItems, refreshCart, refreshWishlist]);

  useEffect(() => {
    if (tokenService.getAccessToken()) fetchProfile().catch(() => {});
  }, [fetchProfile]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};
