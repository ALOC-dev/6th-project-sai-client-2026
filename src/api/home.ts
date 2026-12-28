import { mockFriends, mockTimetable, mockUser } from "@/api/mocks/home";

import type { Friend } from "@/types/friend";
import type { TimetableItem } from "@/types/timetable";
import type { UserProfile } from "@/types/user";

// TODO: 상대 도메인 Hook 연동 후 임시 API 함수 제거

export async function getMockMe(): Promise<UserProfile> {
  return mockUser;
}

export async function getMockTodayClasses(): Promise<TimetableItem[]> {
  return mockTimetable.items;
}

export async function getMockFreeFriends(): Promise<Friend[]> {
  return [
    ...mockFriends,
    {
      friendId: 999,
      friendshipId: 999,
      nickname: "테스트 친구",
      todayClasses: [],
    },
  ];
}
