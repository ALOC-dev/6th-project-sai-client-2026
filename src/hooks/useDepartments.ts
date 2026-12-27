import { useQuery } from "@tanstack/react-query";

import { getDepartments } from "@/api/mypage";
import { mypageKeys } from "@/api/queryKeys";

/** 학과 선택 목록(`GET /departments`). 서버 코드에 고정된 목록이라 앱을 켜 둔 동안 다시 받지 않는다. */
export function useDepartments() {
  return useQuery({
    queryKey: mypageKeys.departments,
    queryFn: getDepartments,
    select: (data) => data.departments,
    staleTime: Infinity,
  });
}
