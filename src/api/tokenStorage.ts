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

// 보안 저장소의 저장·삭제는 네이티브 비동기라 동시에 부르면 끝나는 순서가 보장되지 않는다.
// 호출 순서대로 하나씩 실행해, 메모리 캐시처럼 저장소에도 마지막 호출의 결과가 남게 한다.
// (예: 재발급 토큰 저장 중에 로그아웃하면 삭제가 저장 뒤에 실행돼 토큰이 되살아나지 않는다)
let writeQueue: Promise<void> = Promise.resolve();

export function getAccessToken(): Promise<string | null> {
  cachedAccessToken ??= SecureStore.getItemAsync(ACCESS_TOKEN_KEY, options).catch((error) => {
    cachedAccessToken = null; // 읽기 실패는 캐시하지 않고 다음 호출에서 다시 읽는다.
    throw error;
  });
  return cachedAccessToken;
}

/** 진행 중인 저장·삭제가 끝난 뒤에 읽어, 방금 지우거나 바꾼 값을 옛 값으로 읽지 않는다. */
export function getRefreshToken(): Promise<string | null> {
  return writeQueue.then(() => SecureStore.getItemAsync(REFRESH_TOKEN_KEY, options));
}

function enqueueWrite(task: () => Promise<unknown>): Promise<void> {
  const run = writeQueue.then(task, task).then(() => undefined);
  writeQueue = run.catch(() => undefined); // 실패해도 다음 작업은 실행한다.
  return run;
}

export function setTokens({ accessToken, refreshToken }: AuthTokens): Promise<void> {
  cachedAccessToken = Promise.resolve(accessToken);
  return enqueueWrite(() =>
    Promise.all([
      SecureStore.setItemAsync(ACCESS_TOKEN_KEY, accessToken, options),
      SecureStore.setItemAsync(REFRESH_TOKEN_KEY, refreshToken, options),
    ]),
  );
}

export function clearTokens(): Promise<void> {
  cachedAccessToken = Promise.resolve(null);
  return enqueueWrite(() =>
    Promise.all([
      SecureStore.deleteItemAsync(ACCESS_TOKEN_KEY, options),
      SecureStore.deleteItemAsync(REFRESH_TOKEN_KEY, options),
    ]),
  );
}

/**
 * TODO: 개발용 임시 로그인(`/dev/token`)이 리프레시 토큰을 주게 되면 제거하고 setTokens를 쓴다
 * 접근 토큰만 저장하고 리프레시 토큰은 지운다. 만료(1시간)되면 재발급할 수 없어 강제 로그아웃되고, 앱을 다시 켜면 로그아웃 상태로 시작한다.
 */
export function setAccessTokenOnly(accessToken: string): Promise<void> {
  cachedAccessToken = Promise.resolve(accessToken);
  return enqueueWrite(() =>
    Promise.all([
      SecureStore.setItemAsync(ACCESS_TOKEN_KEY, accessToken, options),
      SecureStore.deleteItemAsync(REFRESH_TOKEN_KEY, options),
    ]),
  );
}
