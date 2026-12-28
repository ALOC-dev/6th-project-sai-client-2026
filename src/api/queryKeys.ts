/**
 * 도메인별 TanStack Query 키. 첫 요소는 도메인 이름이다.
 * 공동 파일: 자기 도메인 블록은 승인 없이 수정하고, 다른 블록은 오너 승인을 받는다.
 * 다른 도메인 데이터를 바꿨다면 그 도메인의 `all`로 무효화한다.
 */

// 오너: 성호
export const authKeys = {
  all: ["auth"] as const,
};

// 오너: 성호
export const mypageKeys = {
  all: ["mypage"] as const,
  me: ["mypage", "me"] as const,
};

// 오너: 성호
export const timetableKeys = {
  all: ["timetable"] as const,
};

// 오너: 성호
export const friendsKeys = {
  all: ["friends"] as const,
};

// 오너: 다은
export const homeKeys = {
  all: ["home"] as const,
  mockMe: ["home", "mock", "me"] as const,
  mockTodayClasses: ["home", "mock", "todayClasses"] as const,
  mockFreeFriends: ["home", "mock", "freeFriends"] as const,
};

// 오너: 다은
export const chatKeys = {
  all: ["chat"] as const,
};

// 오너: 다은
export const appointmentsKeys = {
  all: ["appointments"] as const,
};

// 오너: 다은
export const recommendationKeys = {
  all: ["recommendation"] as const,
};

// 오너: 다은
export const notificationsKeys = {
  all: ["notifications"] as const,
};
