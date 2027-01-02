import type { LocalTime } from "@/types/common";

const MINUTE_MS = 60 * 1000;
const KST_OFFSET_MS = 9 * 60 * MINUTE_MS;

/** UTC 메서드로 읽으면 KST 값이 나오도록 옮긴 Date. 기기 시간대와 무관하다. */
function toKst(date: Date): Date {
  return new Date(date.getTime() + KST_OFFSET_MS);
}

/** KST 날짜 `yyyy-MM-dd`. */
export function getKstDate(date: Date): string {
  return toKst(date).toISOString().slice(0, 10);
}

/** KST 자정부터 지난 분(0~1439). 초는 버린다. */
export function getKstMinutes(date: Date): number {
  const kst = toKst(date);
  return kst.getUTCHours() * 60 + kst.getUTCMinutes();
}

/** 서버 시각 `HH:mm`을 자정부터 지난 분으로 바꾼다. */
export function parseLocalTime(time: LocalTime): number {
  const [hours, minutes] = time.split(":").map(Number);
  return hours * 60 + minutes;
}
