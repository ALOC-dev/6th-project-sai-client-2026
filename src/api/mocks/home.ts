import type { Friend } from "@/types/friend";
import type { Timetable } from "@/types/timetable";
import type { UserProfile } from "@/types/user";

// 내 정보
export const mockUser: UserProfile = {
  userId: 1,
  nickname: "my name",
  profileImageUrl: null,
  statusMessage: null,
  studentId: "2022000000",
  department: "경영학부",
  profileCompleted: true,
  marketingAgreed: false,
  marketingAgreedAt: null,
  createdAt: "2026-12-25T09:00:00",
};

// 오늘 시간표
export const mockTimetable: Timetable = {
  timetableId: 1,
  academicYear: 2026,
  semester: "SECOND",
  updatedAt: "2026-12-25T09:00:00",
  items: [
    {
      timetableItemId: 1,
      courseId: null,
      subjectNo: null,
      dvclNo: null,
      courseName: "인공지능",
      dayOfWeek: "FRI",
      startTime: "12:00",
      endTime: "13:00",
      building: null,
      room: null,
    },
    {
      timetableItemId: 2,
      courseId: null,
      subjectNo: null,
      dvclNo: null,
      courseName: "데이터 통신",
      dayOfWeek: "FRI",
      startTime: "15:00",
      endTime: "16:00",
      building: null,
      room: null,
    },
  ],
};

// 공강 친구 목록
export const mockFriends: Friend[] = [
  {
    friendId: 2,
    friendshipId: 101,
    nickname: "지수",
    todayClasses: [
      {
        startTime: "16:02",
        endTime: "17:00",
      },
    ],
  },
  {
    friendId: 3,
    friendshipId: 102,
    nickname: "리사",
    todayClasses: [
      {
        startTime: "14:50",
        endTime: "16:00",
      },
    ],
  },
  {
    friendId: 4,
    friendshipId: 103,
    nickname: "하진",
    todayClasses: [
      {
        startTime: "14:20",
        endTime: "15:00",
      },
    ],
  },
];
