import { useQuery } from "@tanstack/react-query";

import { getMe } from "@/api/mypage";
import { mypageKeys } from "@/api/queryKeys";

import { useAuthStore } from "./useAuth";

/** 내 정보(`GET /users/me`). 로그인 상태일 때만 요청한다. */
export function useMe() {
  const signedIn = useAuthStore((s) => s.status === "signedIn");
  return useQuery({
    queryKey: mypageKeys.me,
    queryFn: getMe,
    enabled: signedIn,
    // 라우팅 가드와 화면 여러 곳이 같이 구독하므로, 마운트할 때마다 다시 받지 않게 한다. 바꾼 뒤에는 이 키를 무효화한다.
    staleTime: 5 * 60 * 1000,
  });
}
