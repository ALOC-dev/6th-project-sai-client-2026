import { useAuth } from "./useAuth";
import { useMe } from "./useMe";

export interface AuthGate {
  /** 가드를 판단할 준비가 됐는지. false인 동안은 스플래시를 유지한다. */
  ready: boolean;
  signedIn: boolean;
  /** 로그인했지만 초기 설정을 마치지 않음 */
  needsSetup: boolean;
  /** 앱을 다시 켰을 때 `/users/me`를 불러오지 못함(네트워크 등) */
  error: boolean;
  retry: () => void;
}

/**
 * 라우팅 가드용 상태.
 * 초기 설정 여부는 로그인 직후엔 로그인 응답, 앱을 다시 켰을 땐 `/users/me`의 `profileCompleted`로 정한다.
 */
export function useAuthGate(): AuthGate {
  const { status, profileCompleted } = useAuth();
  const me = useMe();

  const signedIn = status === "signedIn";
  const completed = profileCompleted ?? me.data?.profileCompleted;

  return {
    ready: status === "signedOut" || (signedIn && completed !== undefined),
    signedIn,
    needsSetup: signedIn && completed === false,
    error: signedIn && completed === undefined && me.isError,
    retry: () => {
      void me.refetch();
    },
  };
}
