import * as SecureStore from "expo-secure-store";

/** 사이 서버가 발급한 토큰 쌍. `/auth/kakao`, `/auth/refresh` 응답. */
export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

const ACCESS_TOKEN_KEY = "sai.accessToken";
const REFRESH_TOKEN_KEY = "sai.refreshToken";

// 앱이 백그라운드에서 재발급할 수 있도록 첫 잠금 해제 후에는 읽을 수 있게 둔다.
const options: SecureStore.SecureStoreOptions = {
  keychainAccessible: SecureStore.AFTER_FIRST_UNLOCK,
};

// 요청마다 보안 저장소를 읽지 않도록 메모리에 캐시한다. 앱 시작 직후 동시 요청도 한 번만 읽도록 프로미스를 캐시한다.
let cachedAccessToken: Promise<string | null> | null = null;

export function getAccessToken(): Promise<string | null> {
  cachedAccessToken ??= SecureStore.getItemAsync(ACCESS_TOKEN_KEY, options).catch((error) => {
    cachedAccessToken = null; // 읽기 실패는 캐시하지 않고 다음 호출에서 다시 읽는다.
    throw error;
  });
  return cachedAccessToken;
}

export function getRefreshToken(): Promise<string | null> {
  return SecureStore.getItemAsync(REFRESH_TOKEN_KEY, options);
}

export async function setTokens({ accessToken, refreshToken }: AuthTokens): Promise<void> {
  cachedAccessToken = Promise.resolve(accessToken);
  await Promise.all([
    SecureStore.setItemAsync(ACCESS_TOKEN_KEY, accessToken, options),
    SecureStore.setItemAsync(REFRESH_TOKEN_KEY, refreshToken, options),
  ]);
}

export async function clearTokens(): Promise<void> {
  cachedAccessToken = Promise.resolve(null);
  await Promise.all([
    SecureStore.deleteItemAsync(ACCESS_TOKEN_KEY, options),
    SecureStore.deleteItemAsync(REFRESH_TOKEN_KEY, options),
  ]);
}
