import { useQuery } from "@tanstack/react-query";

import { checkNickname } from "@/api/mypage";
import { mypageKeys } from "@/api/queryKeys";

/**
 * 닉네임 중복 확인(`GET /users/nickname/check`).
 * `enabled`가 false여도 이미 확인한 닉네임이면 캐시된 결과를 돌려준다.
 */
export function useNicknameCheck(nickname: string, enabled: boolean) {
  return useQuery({
    queryKey: mypageKeys.nicknameCheck(nickname),
    queryFn: () => checkNickname(nickname),
    enabled,
  });
}
