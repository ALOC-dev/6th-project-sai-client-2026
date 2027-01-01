import { useMutation } from "@tanstack/react-query";

import { logout } from "@/api/auth";
import { getRefreshToken } from "@/api/tokenStorage";

import { signOutLocally } from "./useAuth";

// TODO: utils/push.ts getPushToken()으로 교체
// TODO(푸시 연동 시): 접근 토큰이 만료된 채 로그아웃하면 요청 중 재발급으로 리프레시 토큰이 바뀌어,
// 이전 토큰으로 다시 보낸 요청이 실패하고 기기 등록 해제도 안 될 수 있다. 토큰이 바뀌었으면 새 토큰으로 한 번 더 보낸다.
async function getPushToken(): Promise<string | null> {
  return null;
}

/**
 * 로그아웃 버튼용. 서버에 리프레시 토큰 폐기(+푸시 기기 해제)를 요청한 뒤 로컬을 정리한다.
 * 서버 요청은 최선을 다하고, 실패해도 로컬 정리는 반드시 한다.
 */
export function useLogout() {
  return useMutation({
    mutationFn: async () => {
      try {
        const [refreshToken, pushToken] = await Promise.all([getRefreshToken(), getPushToken()]);
        if (refreshToken) {
          await logout({ refreshToken, pushToken: pushToken ?? undefined }).catch(() => {});
        }
      } finally {
        await signOutLocally();
      }
    },
  });
}
