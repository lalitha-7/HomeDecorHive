
import Cookies from 'js-cookie';

export const BASE_URL = import.meta.env.VITE_API_BASE_URL;
console.log("BASE URL:", BASE_URL);

export const apiUrl = (path) => `${BASE_URL}${path}`;



export const getAccessToken = () => Cookies.get('access_token');

export const getRefreshToken = () => Cookies.get('refresh_token');

export const saveTokens = (access, refresh) => {
  if (access) {
    Cookies.set('access_token', access);
  }

  if (refresh) {
    Cookies.set('refresh_token', refresh);
  }
};

export const clearTokens = () => {
  Cookies.remove('access_token');
  Cookies.remove('refresh_token');
};

let refreshPromise = null;

const refreshAccessToken = async () => {
  const refresh = getRefreshToken();

  if (!refresh) {
    return null;
  }

  if (!refreshPromise) {
    refreshPromise = (async () => {
      try {
        const response = await fetch(apiUrl('/api/users/refresh/'), {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ refresh }),
        });

        if (!response.ok) {
          clearTokens();
          return null;
        }

        const data = await response.json();

        if (!data.access) {
          clearTokens();
          return null;
        }

        saveTokens(data.access, data.refresh);

        return data.access;
      } catch (error) {
        return null;
      } finally {
        refreshPromise = null;
      }
    })();
  }

  return refreshPromise;
};

export const apiFetch = async (path, options = {}) => {
  const { public: isPublic = false, ...fetchOptions } = options;

  const headers = new Headers(fetchOptions.headers || {});

  if (!headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json');
  }

  const token = getAccessToken();

  if (isPublic) {
    headers.delete('Authorization');
  } else if (token) {
    headers.set('Authorization', `Bearer ${token}`);
  }

  const response = await fetch(apiUrl(path), {
    ...fetchOptions,
    headers,
  });

  if (response.status !== 401 || isPublic) {
    return response;
  }

  const newAccessToken = await refreshAccessToken();

  if (!newAccessToken) {
    clearTokens();

    if (
      window.location.pathname !== '/login' &&
      window.location.pathname !== '/register'
    ) {
      window.location.assign('/login');
    }

    return response;
  }

  headers.set('Authorization', `Bearer ${newAccessToken}`);

  return fetch(apiUrl(path), {
    ...fetchOptions,
    headers,
  });
};
