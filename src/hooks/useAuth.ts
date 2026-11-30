import { useSyncExternalStore } from "react";

import { resetAuthSession, subscribeAuthExpired } from "@/api/client";
import { queryClient } from "@/api/queryClient";
import { clearTokens, getRefreshToken, setTokens, type AuthTokens } from "@/api/tokenStorage";

/**
 * 앱 전체의 로그인 상태.
 * 로그인 여부의 기준은 보안 저장소의 리프레시 토큰이다. 화면 이동은 `_layout.tsx`의 `Stack.Protected`가 이 상태를 보고 처리한다.
 */

export type AuthStatus = "loading" | "signedOut" | "signedIn";

export interface AuthState {
  status: AuthStatus;
  /**
   * 초기 설정 완료 여부. 로그인 응답으로 알게 되면 여기에 둔다.
   * 앱을 다시 켰을 때는 null이고, 그때는 `/users/me`의 값을 쓴다.
   */
  profileCompleted: boolean | null;
}

let state: AuthState = { status: "loading", profileCompleted: null };
const listeners = new Set<() => void>();

function setState(next: AuthState) {
  state = next;
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getSnapshot() {
  return state;
}

export function useAuth(): AuthState {
  return useSyncExternalStore(subscribe, getSnapshot);
}

let bootstrapped = false;

/** 앱 시작 시 한 번. 리프레시 토큰이 있으면 로그인 상태로 시작한다(만료 여부는 첫 요청의 재발급에서 판단). */
export async function bootstrapAuth(): Promise<void> {
  if (bootstrapped) return;
  bootstrapped = true;
  try {
    const refreshToken = await getRefreshToken();
    setState({ status: refreshToken ? "signedIn" : "signedOut", profileCompleted: null });
  } catch {
    setState({ status: "signedOut", profileCompleted: null });
  }
}

/** 로그인 성공 후 서버 토큰을 저장하고 로그인 상태로 바꾼다. */
export async function signIn(tokens: AuthTokens, profileCompleted: boolean): Promise<void> {
  await setTokens(tokens);
  setState({ status: "signedIn", profileCompleted });
}

/** 초기 설정을 마쳤을 때 호출한다. */
export function markProfileCompleted(): void {
  setState({ ...state, profileCompleted: true });
}

/**
 * 일반 로그아웃과 강제 로그아웃이 같이 쓰는 로컬 정리.
 * 서버 호출은 하지 않는다(로그아웃 API는 `useLogout`이 먼저 부른다).
 */
export async function signOutLocally(): Promise<void> {
  resetAuthSession();
  await clearTokens();
  // TODO: STOMP 연결 끊기 (채팅 담당과 인터페이스 합의 후)
  // 상태를 먼저 바꿔 로그인 뒤 화면을 내린 다음 캐시를 비운다. 반대로 하면 화면에 남은 쿼리가 토큰 없이 다시 요청한다.
  setState({ status: "signedOut", profileCompleted: null });
  queryClient.clear();
}

// 재발급까지 실패하면(리프레시 토큰 만료·폐기) 강제 로그아웃. 로그아웃 API는 부르지 않는다.
subscribeAuthExpired(() => {
  void signOutLocally();
});
