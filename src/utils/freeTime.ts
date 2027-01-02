import type { ClassTime } from "@/types/timetable";

import { getKstMinutes, parseLocalTime } from "./date";

export interface FreeStatus<T extends ClassTime = ClassTime> {
  /** 지금 수업 중이 아니면 true. 오늘 수업이 없거나 모두 끝났어도 true. */
  isFree: boolean;
  /** 가장 최근에 끝난 수업. 없으면 null. */
  previousClass: T | null;
  /** 지금 듣는 수업. 공강이면 null. */
  currentClass: T | null;
  /** 다음에 시작할 수업. 남은 수업이 없으면 null. */
  nextClass: T | null;
  /** 다음 수업까지 남은 공강 시간(분). 수업 중이거나 남은 수업이 없으면 null. */
  remainingMinutes: number | null;
}

/**
 * 오늘 수업과 현재 시각으로 공강 상태를 계산한다. 내 시간표와 친구의 `todayClasses`에 같이 쓴다.
 * 수업 시간은 시작 시각을 포함하고 종료 시각은 포함하지 않는다(서버의 `available` 필터와 같은 기준).
 * @param todayClasses 서버 응답 그대로 시작 시각 오름차순이며 서로 겹치지 않는 오늘(KST) 수업
 */
export function getFreeStatus<T extends ClassTime>(
  todayClasses: readonly T[],
  now: Date,
): FreeStatus<T> {
  const nowMinutes = getKstMinutes(now);
  let previousClass: T | null = null;
  let currentClass: T | null = null;
  let nextClass: T | null = null;

  for (const item of todayClasses) {
    if (parseLocalTime(item.startTime) > nowMinutes) {
      nextClass = item;
      break;
    }
    if (parseLocalTime(item.endTime) > nowMinutes) currentClass = item;
    else previousClass = item;
  }

  const isFree = currentClass === null;
  return {
    isFree,
    previousClass,
    currentClass,
    nextClass,
    remainingMinutes:
      isFree && nextClass !== null ? parseLocalTime(nextClass.startTime) - nowMinutes : null,
  };
}
