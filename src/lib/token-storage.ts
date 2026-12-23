const ACCESS_KEY = 'accessToken';
const REFRESH_KEY = 'refreshToken';

// ponytail: 웹앱이라 localStorage에 둡니다. XSS 대비가 필요해지면 httpOnly 쿠키로 옮겨 주세요.
export const tokenStorage = {
  getAccess: () => localStorage.getItem(ACCESS_KEY),
  getRefresh: () => localStorage.getItem(REFRESH_KEY),
  save: (accessToken: string, refreshToken: string) => {
    localStorage.setItem(ACCESS_KEY, accessToken);
    localStorage.setItem(REFRESH_KEY, refreshToken);
  },
  clear: () => {
    localStorage.removeItem(ACCESS_KEY);
    localStorage.removeItem(REFRESH_KEY);
  },
};
