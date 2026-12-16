import * as SecureStore from 'expo-secure-store';
import { Platform } from 'react-native';

const ACCESS_KEY = 'accessToken';
const REFRESH_KEY = 'refreshToken';

// ponytail: secure-store는 웹을 지원하지 않아서 웹에서만 localStorage를 씁니다.
const store =
  Platform.OS === 'web'
    ? {
        get: async (key: string) => localStorage.getItem(key),
        set: async (key: string, value: string) => localStorage.setItem(key, value),
        remove: async (key: string) => localStorage.removeItem(key),
      }
    : {
        get: (key: string) => SecureStore.getItemAsync(key),
        set: (key: string, value: string) => SecureStore.setItemAsync(key, value),
        remove: (key: string) => SecureStore.deleteItemAsync(key),
      };

export const tokenStorage = {
  getAccess: () => store.get(ACCESS_KEY),
  getRefresh: () => store.get(REFRESH_KEY),
  save: (accessToken: string, refreshToken: string) =>
    Promise.all([store.set(ACCESS_KEY, accessToken), store.set(REFRESH_KEY, refreshToken)]),
  clear: () => Promise.all([store.remove(ACCESS_KEY), store.remove(REFRESH_KEY)]),
};
