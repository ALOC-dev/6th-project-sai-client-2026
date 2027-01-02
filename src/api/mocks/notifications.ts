import type { NotificationResponse } from "@/types/notification";

export const mockNotifications: NotificationResponse = {
  notifications: [
    {
      notificationId: 1,
      type: "FRIEND_REQUEST",
      actor: {
        userId: 101,
        nickname: "로제",
        profileImageUrl: null,
      },
      referenceId: 201,
      requestStatus: "PENDING",
      isRead: false,
      createdAt: "2026-12-28T14:00:00",
    },
    {
      notificationId: 2,
      type: "FRIEND_REQUEST",
      actor: {
        userId: 102,
        nickname: "정국",
        profileImageUrl: null,
      },
      referenceId: 202,
      requestStatus: "PENDING",
      isRead: false,
      createdAt: "2026-12-28T13:00:00",
    },
    {
      notificationId: 3,
      type: "FRIEND_REQUEST",
      actor: {
        userId: 103,
        nickname: "카리나",
        profileImageUrl: null,
      },
      referenceId: 203,
      requestStatus: "PENDING",
      isRead: false,
      createdAt: "2026-12-28T12:00:00",
    },
    {
      notificationId: 4,
      type: "CHAT_INVITE",
      actor: {
        userId: 104,
        nickname: "제니",
        profileImageUrl: null,
      },
      referenceId: 301,
      requestStatus: null,
      isRead: false,
      createdAt: "2026-12-28T11:00:00",
    },
    {
      notificationId: 5,
      type: "POKE",
      actor: {
        userId: 105,
        nickname: "리사",
        profileImageUrl: null,
      },
      referenceId: null,
      requestStatus: null,
      isRead: true,
      createdAt: "2026-12-28T10:00:00",
    },
    {
      notificationId: 6,
      type: "FRIEND_ACCEPTED",
      actor: {
        userId: 106,
        nickname: "지수",
        profileImageUrl: null,
      },
      referenceId: null,
      requestStatus: null,
      isRead: true,
      createdAt: "2026-12-28T09:00:00",
    },
  ],
  nextCursor: null,
};
