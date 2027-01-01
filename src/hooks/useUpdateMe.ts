import { useMutation, useQueryClient } from "@tanstack/react-query";

import { ApiError } from "@/api/client";
import { updateMe, type NicknameCheckResponse } from "@/api/mypage";
import { mypageKeys } from "@/api/queryKeys";

/** 409 = 이미 사용 중인 닉네임. */
export function isNicknameTakenError(error: unknown): boolean {
  return error instanceof ApiError && error.status === 409;
}

/**
 * 회원정보 수정(`PATCH /users/me`). 초기 설정과 프로필 수정이 같이 쓴다.
 * 성공하면 응답으로 내 정보 캐시를 갱신한다. 초기 설정이면 라우팅 가드가 이 값을 보고 탭으로 보낸다.
 */
export function useUpdateMe() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: updateMe,
    onSuccess: async (me) => {
      // 진행 중이던 내 정보 조회가 늦게 끝나 옛 값으로 덮어쓰지 않게 한다.
      await queryClient.cancelQueries({ queryKey: mypageKeys.me });
      queryClient.setQueryData(mypageKeys.me, me);
    },
    onError: (error, { nickname }) => {
      // 중복 확인 뒤 다른 사람이 먼저 쓴 경우. 확인 결과를 고쳐 닉네임 필드에 오류가 뜨게 한다.
      if (nickname !== undefined && isNicknameTakenError(error)) {
        queryClient.setQueryData<NicknameCheckResponse>(mypageKeys.nicknameCheck(nickname), {
          nickname,
          available: false,
        });
      }
    },
  });
}
