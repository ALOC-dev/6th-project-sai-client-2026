import { useAuthStore } from "./useAuth";
import { useMe } from "./useMe";

export interface AuthGate {
  /** 가드를 판단할 준비가 됐는지. false인 동안은 스플래시를 유지한다. */
  ready: boolean;
  signedIn: boolean;
  /** 로그인했지만 초기 설정을 마치지 않음 */
  needsSetup: boolean;
  /** 앱을 다시 켰을 때 `/users/me`를 불러오지 못함(네트워크 등) */
  error: boolean;
  /** `retry`로 다시 불러오는 중. 이때도 `error`는 true로 남기 때문에 필요 */
  retrying: boolean;
  retry: () => void;
}

/**
 * 라우팅 가드용 상태.
 * 초기 설정 여부는 `/users/me`의 `profileCompleted`가 기준이고, 그게 오기 전(로그인 직후)에만 로그인 응답 값을 쓴다.
 */
export function useAuthGate(): AuthGate {
  const status = useAuthStore((s) => s.status);
  const profileCompletedAtLogin = useAuthStore((s) => s.profileCompleted);
  const me = useMe();

  const signedIn = status === "signedIn";
  // useMe 확인, 없으면 로그인 시점 프로필 여부 확인, 없으면 undefined
  const completed = me.data?.profileCompleted ?? profileCompletedAtLogin ?? undefined;

  return {
    ready: status === "signedOut" || (signedIn && completed !== undefined),
    signedIn,
    needsSetup: signedIn && completed === false,
    error: signedIn && completed === undefined && me.isError,
    retrying: me.isFetching,
    retry: () => {
      void me.refetch();
    },
  };
}
