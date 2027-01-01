import { resetAuthSession, subscribeAuthExpired } from "@/api/client";

import { getMe } from "@/api/mypage";
import { queryClient } from "@/api/queryClient";
import { mypageKeys } from "@/api/queryKeys";
import {
  clearTokens,
  getAccessToken,
  getRefreshToken,
  setAccessTokenOnly,
  setTokens,
  type AuthTokens,
} from "@/api/tokenStorage";
import { create } from "zustand";

/**
 * 앱 전체의 로그인 상태(zustand 스토어).
 * 로그인 여부의 기준은 보안 저장소의 리프레시 토큰이다. 화면 이동은 `_layout.tsx`의 `Stack.Protected`가 이 상태를 보고 처리한다.
 * 컴포넌트에서는 `useAuthStore((s) => s.status)`처럼 필요한 값만 골라 구독한다.
 * 상태 변경은 아래 함수로만 한다. React 밖(`client.ts`의 강제 로그아웃)에서도 부를 수 있다.
 */

export type AuthStatus = "loading" | "signedOut" | "signedIn";

export interface AuthState {
  status: AuthStatus;
  /**
   * 로그인 응답의 초기 설정 완료 여부. `/users/me`가 도착하기 전까지만 쓰는 임시 값이다.
   * 초기 설정 완료 같은 변경은 `/users/me` 캐시(`mypageKeys.me`)를 갱신하면 된다.
   */
  profileCompleted: boolean | null;
}

export const useAuthStore = create<AuthState>()(() => ({
  status: "loading",
  profileCompleted: null,
}));

let bootstrapPromise: Promise<void> | null = null;

/**
 * 앱 시작 시 한 번. 리프레시 토큰이 있으면 로그인 상태로 시작한다(만료 여부는 첫 요청의 재발급에서 판단).
 * 접근 토큰도 같이 읽어 메모리 캐시를 채워 두면 첫 요청이 보안 저장소를 다시 읽지 않는다.
 */
export function bootstrapAuth(): Promise<void> {
  bootstrapPromise ??= Promise.all([getRefreshToken(), getAccessToken().catch(() => null)])
    .then(([refreshToken]) => refreshToken)
    .catch(() => null)
    .then((refreshToken) => {
      useAuthStore.setState({ status: refreshToken ? "signedIn" : "signedOut" });
    });
  return bootstrapPromise;
}

/**
 * 로그인 성공 후 서버 토큰을 저장하고 로그인 상태로 바꾼다.
 * `profileCompleted`는 `/users/me`가 도착하기 전까지 화면 분기에 쓰는 값이다(도착하면 그쪽이 우선).
 */
export async function signIn(tokens: AuthTokens, profileCompleted: boolean): Promise<void> {
  await setTokens(tokens);
  useAuthStore.setState({ status: "signedIn", profileCompleted });
}

/**
 * TODO: 개발용 임시 로그인. 카카오 SDK 연동 후 제거
 * `/dev/token`으로 받은 접근 토큰을 저장하고, `/users/me`로 초기 설정 여부를 확인한 뒤 로그인 상태로 바꾼다.
 * 내 정보를 먼저 받아 캐시에 넣어 두므로, 가드가 확인을 기다리며 빈 화면을 보이지 않고 바로 탭 또는 초기 설정 화면으로 보낸다.
 * 리프레시 토큰이 없어 접근 토큰이 만료되면(1시간) 강제 로그아웃되고, 앱을 다시 켜면 로그인 화면으로 돌아온다.
 */
export async function signInForDev(accessToken: string): Promise<void> {
  await setAccessTokenOnly(accessToken);
  try {
    const me = await getMe();
    queryClient.setQueryData(mypageKeys.me, me);
    useAuthStore.setState({ status: "signedIn", profileCompleted: me.profileCompleted });
  } catch (error) {
    await clearTokens();
    throw error;
  }
}

/**
 * 로그인 상태만 내리고 캐시를 비운다.
 * 토큰은 호출하는 쪽이 먼저 지워야 한다. 남아 있으면 다시 요청한 쿼리가 옛 토큰으로 성공해 이전 사용자 데이터를 캐시에 다시 채운다.
 */
function markSignedOut(): void {
  // TODO: STOMP 연결 끊기 (채팅 담당과 인터페이스 합의 후)
  // clear()는 화면의 useQuery에 알리지 않아서, 캐시만 비우면 화면은 이전 데이터를 들고 있다가 다시 그려질 때 토큰 없이 재요청한다(401).
  // 상태와 캐시를 함께 바꾸어, 다음 렌더에서 이전 쿼리들의 재요청(401)을 막는다
  useAuthStore.setState({ status: "signedOut", profileCompleted: null });
  queryClient.clear();
}

/**
 * 로그아웃 버튼 등 앱이 직접 끝내는 로그아웃의 로컬 정리.
 * 서버 호출은 하지 않는다(로그아웃 API는 `useLogout`이 먼저 부른다).
 */
export async function signOutLocally(): Promise<void> {
  resetAuthSession();
  await clearTokens();
  markSignedOut();
}

/**
 * 재발급까지 실패했을 때(리프레시 토큰 만료·폐기)의 강제 로그아웃을 구독한다. 해제 함수를 반환한다.
 * 토큰 정리는 `client.ts`가 이미 했으므로 상태와 캐시만 정리한다. 로그아웃 API는 부르지 않는다.
 */
export function watchAuthExpired(): () => void {
  return subscribeAuthExpired(markSignedOut);
}
