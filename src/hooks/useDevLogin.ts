import { useMutation } from "@tanstack/react-query";

import { issueDevToken } from "@/api/auth";

import { signInForDev } from "./useAuth";

// 로컬 서버에서 쓸 테스트 사용자. 없으면 서버가 이 kakaoId로 새로 가입시킨다.
const DEV_KAKAO_ID = 1;

/**
 * TODO: 개발용 임시 로그인. 카카오 SDK 연동 후 제거
 * 로컬 서버(local 프로필)의 `/dev/token`으로 테스트 사용자 토큰을 받아 로그인한다.
 */
export function useDevLogin() {
  return useMutation({
    mutationFn: async () => {
      const { accessToken } = await issueDevToken(DEV_KAKAO_ID);
      await signInForDev(accessToken);
    },
  });
}
