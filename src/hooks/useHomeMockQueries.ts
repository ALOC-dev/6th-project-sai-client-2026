import { useQuery } from "@tanstack/react-query";

import { getMockFreeFriends, getMockMe, getMockTodayClasses } from "@/api/home";
import { homeKeys } from "@/api/queryKeys";

// TODO: hooks/useMe.ts의 useMe()로 교체
export function useMe() {
  return useQuery({
    queryKey: homeKeys.mockMe,
    queryFn: getMockMe,
  });
}

// TODO: hooks/useTimetable.ts의 useMyTodayClasses()로 교체
export function useMyTodayClasses() {
  return useQuery({
    queryKey: homeKeys.mockTodayClasses,
    queryFn: getMockTodayClasses,
  });
}

// TODO: hooks/useFriends.ts의 useFreeFriendsNow()로 교체
export function useFreeFriendsNow() {
  return useQuery({
    queryKey: homeKeys.mockFreeFriends,
    queryFn: getMockFreeFriends,
  });
}
