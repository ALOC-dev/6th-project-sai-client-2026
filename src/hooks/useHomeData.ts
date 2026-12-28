import { useFreeFriendsNow, useMe, useMyTodayClasses } from "./useHomeMockQueries";

export function useHomeData() {
  // TODO: 상대 도메인의 실제 Hook으로 교체
  const meQuery = useMe();
  const timetableQuery = useMyTodayClasses();
  const friendsQuery = useFreeFriendsNow();

  const user = meQuery.data;
  const todayClasses = timetableQuery.data ?? [];
  const friends = friendsQuery.data ?? [];

  const isLoading = meQuery.isLoading || timetableQuery.isLoading || friendsQuery.isLoading;

  const isError = meQuery.isError || timetableQuery.isError || friendsQuery.isError;

  // TODO: getFreeStatus()로 이전·다음 수업 및 공강 상태 판단
  const previousClass = todayClasses[0];
  const nextClass = todayClasses[1];

  const blocks = [
    ...(previousClass
      ? [
          {
            id: String(previousClass.timetableItemId),
            title: previousClass.courseName,
            start: 12 * 60,
            end: 13 * 60,
            type: "previous" as const,
          },
        ]
      : []),

    ...(previousClass && nextClass
      ? [
          {
            id: "free",
            title: "공강 시간",
            start: 13 * 60,
            end: 15 * 60,
            type: "free" as const,
          },
        ]
      : []),

    ...(nextClass
      ? [
          {
            id: String(nextClass.timetableItemId),
            title: nextClass.courseName,
            start: 15 * 60,
            end: 16 * 60,
            type: "next" as const,
          },
        ]
      : []),
  ];

  // TODO: getFreeStatus() 연동 후 임시 공강 시간 제거
  const mockRemainingTimes = ["2시간 32분", "1시간 20분", "50분"];

  return {
    isLoading,
    isError,
    nickname: user?.nickname ?? "",

    // TODO: getFreeStatus() 결과에 따라 상태 문구 및 시간 표시
    statusText: todayClasses.length === 0 ? "오늘은 수업이 없어요" : "지금은 공강이에요",

    remainingTime: nextClass ? "1시간 30분" : "—",
    nextClassName: nextClass?.courseName ?? "다음 수업 없음",
    nextClassTime: nextClass?.startTime ?? "—",

    timeline: {
      // TODO: 실제 수업 시간 및 현재 시간에 맞게 변경
      startHour: 12,
      endHour: 16,
      currentTime: 13 * 60 + 30,
      blocks,
    },

    freeFriends: friends.map((friend, index) => ({
      friendId: friend.friendId,
      nickname: friend.nickname,
      remainingTime: mockRemainingTimes[index] ?? "—",
    })),
  };
}
