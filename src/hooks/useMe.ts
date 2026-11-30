import { useQuery } from "@tanstack/react-query";

import { getMe } from "@/api/mypage";
import { mypageKeys } from "@/api/queryKeys";

import { useAuth } from "./useAuth";

/** 내 정보(`GET /users/me`). 로그인 상태일 때만 요청한다. */
export function useMe() {
  const { status } = useAuth();
  return useQuery({
    queryKey: mypageKeys.me,
    queryFn: getMe,
    enabled: status === "signedIn",
  });
}
