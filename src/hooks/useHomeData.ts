import { mockFriends, mockTimetable, mockUser } from "@/api/mocks/home";

export function useHomeData() {
  const user = mockUser;
  const todayClasses = mockTimetable.items;
  const friends = mockFriends;

  // TODO: useMe()로 교체
  // TODO: useMyTodayClasses()로 교체
  // TODO: useFreeFriendsNow()로 교체
  // TODO: getFreeStatus()로 공강 상태 및 남은 시간 계산

  const previousClass = todayClasses[0];
  const nextClass = todayClasses[1];

  return {
    nickname: user.nickname,
    statusText: "지금은 공강이에요",
    remainingTime: "1시간 30분",
    nextClassName: nextClass.courseName,
    nextClassTime: nextClass.startTime,

    timeline: {
      startHour: 12,
      endHour: 16,
      currentTime: 13 * 60 + 30,
      blocks: [
        {
          id: String(previousClass.timetableItemId),
          title: previousClass.courseName,
          start: 12 * 60,
          end: 13 * 60,
          type: "previous" as const,
        },
        {
          id: "free",
          title: "공강 시간",
          start: 13 * 60,
          end: 15 * 60,
          type: "free" as const,
        },
        {
          id: String(nextClass.timetableItemId),
          title: nextClass.courseName,
          start: 15 * 60,
          end: 16 * 60,
          type: "next" as const,
        },
      ],
    },

    freeFriends: friends.map((friend, index) => ({
      friendId: friend.friendId,
      nickname: friend.nickname,
      remainingTime: ["2시간 32분", "1시간 20분", "50분"][index],
    })),
  };
}
