import {
  clearTokens,
  getAccessToken,
  getRefreshToken,
  setTokens,
  type AuthTokens,
} from "./tokenStorage";

/**
 * 공용 요청 함수. 경로는 `/api/v1` 뒷부분만 넘긴다 (`client.get('/friends')`).
 * - 기본으로 `Authorization: Bearer <접근 토큰>`을 붙인다. 로그인·재발급처럼 토큰 없이 보낼 때는 `{ auth: false }`.
 * - 401이면 리프레시 토큰으로 한 번 재발급하고 원래 요청을 다시 보낸다.
 * - 재발급까지 실패하면 토큰을 지우고 `subscribeAuthExpired` 리스너에 알린다(강제 로그아웃).
 *   이때 로그아웃 API는 호출하지 않는다(명세: 기기 등록 유지).
 */

const BASE_URL = `${process.env.EXPO_PUBLIC_API_URL ?? ""}/api/v1`;
const REFRESH_PATH = "/auth/refresh";

export class ApiError extends Error {
  constructor(
    readonly status: number,
    readonly body: unknown,
  ) {
    super(`API ${status}`);
    this.name = "ApiError";
  }
}

export interface RequestOptions {
  /** false면 인증 헤더를 붙이지 않고, 401이어도 재발급하지 않는다. 기본 true. */
  auth?: boolean;
}

type Method = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

// ── 인증 세션 상태 ────────────────────────────────────────────

/** 로그아웃·강제 로그아웃마다 올라간다. 그 전에 시작한 재발급의 결과는 버린다. */
let authGeneration = 0;
/** 진행 중인 재발급. 동시에 401을 받은 요청들이 이 하나를 기다린다. */
let refreshPromise: Promise<boolean> | null = null;
const authExpiredListeners = new Set<() => void>();

/** 재발급에 실패해 세션이 끝났을 때 호출된다. 해제 함수를 반환한다. */
export function subscribeAuthExpired(listener: () => void): () => void {
  authExpiredListeners.add(listener);
  return () => {
    authExpiredListeners.delete(listener);
  };
}

/**
 * 로그아웃할 때 토큰을 지우기 전에 호출한다.
 * 진행 중이던 재발급 응답이 늦게 도착해도 토큰을 다시 저장하지 않게 한다.
 */
export function resetAuthSession(): void {
  authGeneration += 1;
  // 리프레시 여부를 null로 비움
  refreshPromise = null;
}

async function expireSession(): Promise<void> {
  resetAuthSession();
  await clearTokens();
  authExpiredListeners.forEach((listener) => listener());
}

/** 재발급에 성공하면 true, 세션이 끝났으면 false. 네트워크·5xx 오류는 throw(로그아웃시키지 않음). */
async function refreshTokens(): Promise<boolean> {
  // 현재 로그아웃 횟수 기록
  const generation = authGeneration;
  const refreshToken = await getRefreshToken();
  // 읽는 사이 로그아웃됐으면(토큰이 지워져 null일 수 있음) 강제 로그아웃을 다시 알리지 않는다.
  if (generation !== authGeneration) return false;
  if (!refreshToken) {
    // 리프레시 토큰이 보안 저장소에 없으면 지웠다는 뜻 => 로그아웃 세션 끝내기
    await expireSession();
    return false;
  }

  // 리프레시 토큰 가져오는 데 성공했을 경우 /auth/refresh로 새 토큰 요청
  const res = await send("POST", REFRESH_PATH, { refreshToken }, null);
  if (generation !== authGeneration) return false; // 새 토큰 가져오는 사이 로그아웃됨

  if (res.status === 400 || res.status === 401) {
    await expireSession();
    return false;
  }
  if (!res.ok) throw new ApiError(res.status, await parseBody(res));

  // 로테이션: 리프레시 토큰도 새로 오므로 둘 다 저장한다.
  const tokens = (await res.json()) as AuthTokens;
  // 본문을 읽는 사이 로그아웃됐으면, 방금 지운 저장소에 토큰을 다시 넣지 않는다.
  // 확인과 setTokens 호출 사이에 await가 없어야 한다.
  if (generation !== authGeneration) return false;
  await setTokens(tokens);
  return true;
}

function refreshOnce(): Promise<boolean> {
  if (!refreshPromise) {
    const promise = refreshTokens().finally(() => {
      if (refreshPromise === promise) {
        refreshPromise = null;
      }
    });
    refreshPromise = promise;
  }
  return refreshPromise;
}

// ── 요청 ──────────────────────────────────────────────────────

function send(method: Method, path: string, body: unknown, token: string | null) {
  const headers: Record<string, string> = { Accept: "application/json" };
  if (body !== undefined) headers["Content-Type"] = "application/json";
  if (token) headers.Authorization = `Bearer ${token}`;

  return fetch(`${BASE_URL}${path}`, {
    method,
    headers,
    body: body === undefined ? undefined : JSON.stringify(body),
  });
}

async function parseBody(res: Response): Promise<unknown> {
  const text = await res.text();
  if (!text) return undefined;
  try {
    return JSON.parse(text);
  } catch {
    return text;
  }
}

async function request<T>(
  method: Method,
  path: string,
  body: unknown,
  { auth = true }: RequestOptions = {},
): Promise<T> {
  // 이 요청이 속한 세션. 응답을 기다리는 사이 로그아웃·강제 로그아웃이 있었는지 확인하는 데 쓴다.
  const generation = authGeneration;
  // 인증이 필요한 요청이면 AccessToken 가져오고 아니면 null
  const usedToken = auth ? await getAccessToken() : null;
  let res = await send(method, path, body, usedToken);

  // 그 사이 세션이 바뀌었으면 재발급·재시도 없이 401을 그대로 던진다.
  // (로그아웃 뒤 강제 로그아웃 알림이 다시 가거나, 재로그인한 새 토큰으로 옛 요청을 재시도하지 않도록)
  if (res.status === 401 && auth && generation === authGeneration) {
    // 다른 요청이 이미 재발급했으면 새 토큰으로 바로 재시도한다. 재시도는 한 번만.
    const currentToken = await getAccessToken();

    // refreshOnce는 || 아직 토큰이 새로 발급되지 않은 경우(아직 대기중이거나 첫 요청이거나)에만 실행
    const canRetry = (currentToken !== null && currentToken !== usedToken) || (await refreshOnce());
    if (canRetry) res = await send(method, path, body, await getAccessToken());
  }

  // response가 2xx아니면 ApiError 발생시키고 끝
  if (!res.ok) throw new ApiError(res.status, await parseBody(res));
  // response를 json으로 parse해서 리턴
  return (await parseBody(res)) as T;
}

export const client = {
  get: <T>(path: string, options?: RequestOptions) => request<T>("GET", path, undefined, options),
  post: <T>(path: string, body?: unknown, options?: RequestOptions) =>
    request<T>("POST", path, body, options),
  put: <T>(path: string, body?: unknown, options?: RequestOptions) =>
    request<T>("PUT", path, body, options),
  patch: <T>(path: string, body?: unknown, options?: RequestOptions) =>
    request<T>("PATCH", path, body, options),
  delete: <T>(path: string, options?: RequestOptions) =>
    request<T>("DELETE", path, undefined, options),
};
