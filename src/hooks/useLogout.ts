import { useMutation } from "@tanstack/react-query";

import { logout } from "@/api/auth";
import { getRefreshToken } from "@/api/tokenStorage";

import { signOutLocally } from "./useAuth";

// TODO: utils/push.ts getPushToken()으로 교체
async function getPushToken(): Promise<string | null> {
  return null;
}

/**
 * 로그아웃 버튼용. 서버에 리프레시 토큰 폐기(+푸시 기기 해제)를 요청한 뒤 로컬을 정리한다.
 * 서버 요청이 실패해도 로컬 정리는 반드시 한다.
 */
export function useLogout() {
  return useMutation({
    mutationFn: async () => {
      try {
        const refreshToken = await getRefreshToken();
        if (refreshToken) {
          const pushToken = (await getPushToken()) ?? undefined;
          await logout({ refreshToken, pushToken });
        }
      } catch {
        // 서버 로그아웃 실패는 무시한다. 토큰은 아래에서 지우므로 이 기기는 로그아웃된다.
      } finally {
        await signOutLocally();
      }
    },
  });
}
