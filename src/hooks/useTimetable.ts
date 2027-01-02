import { useQuery } from "@tanstack/react-query";

import { timetableKeys } from "@/api/queryKeys";
import { getMyTimetable } from "@/api/timetable";
import { getKstDate } from "@/utils/date";

/** 내 오늘(KST) 수업 목록. 시작 시각순이며, 시간표나 오늘 수업이 없으면 빈 배열. */
export function useMyTodayClasses() {
  return useQuery({
    queryKey: timetableKeys.myToday(getKstDate(new Date())),
    queryFn: () => getMyTimetable({ today: true }),
    select: (timetable) => timetable.items,
  });
}
