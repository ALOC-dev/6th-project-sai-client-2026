import type { Timetable } from "@/types/timetable";

import { client } from "./client";

export interface GetMyTimetableOptions {
  /** true면 오늘 요일(KST) 수업만 받는다. 기본 false. */
  today?: boolean;
}

/** `GET /timetables/me` 현재 학기(KST) 내 시간표 조회. 시간표가 없으면 `items`는 빈 배열. */
export function getMyTimetable({ today = false }: GetMyTimetableOptions = {}): Promise<Timetable> {
  return client.get<Timetable>(today ? "/timetables/me?today=true" : "/timetables/me");
}
