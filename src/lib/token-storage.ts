const KEY = 'accessToken';

// ponytail: 웹앱이라 localStorage에 둡니다. XSS 대비가 필요해지면 httpOnly 쿠키로 옮겨 주세요.
export const tokenStorage = {
  get: () => localStorage.getItem(KEY),
  save: (accessToken: string) => localStorage.setItem(KEY, accessToken),
  clear: () => localStorage.removeItem(KEY),
};
