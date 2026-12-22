import { useMutation } from "@tanstack/react-query";

import { kakaoLogin } from "@/api/auth";
import { getKakaoAccessToken } from "@/utils/kakaoLogin";

import { signIn } from "./useAuth";

/**
 * 카카오 로그인 → 서버 로그인 → 토큰 저장.
 * 사용자가 카카오 로그인을 취소하면 에러 없이 끝난다.
 * 성공하면 인증 상태가 바뀌고, `_layout.tsx`의 가드가 탭 또는 초기 설정 화면으로 보낸다.
 */
export function useKakaoLogin() {
  return useMutation({
    mutationFn: async () => {
      const kakaoAccessToken = await getKakaoAccessToken();
      if (!kakaoAccessToken) return; // 사용자가 취소함

      const res = await kakaoLogin(kakaoAccessToken);
      await signIn(res, res.profileCompleted);
    },
  });
}
