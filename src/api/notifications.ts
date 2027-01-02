import { mockNotifications } from "@/api/mocks/notifications";
import type { Id } from "@/types/common";
import type { NotificationResponse } from "@/types/notification";

let mockData: NotificationResponse = mockNotifications;

// TODO: 실제 알림 목록 조회 API로 교체
export async function getNotifications(): Promise<NotificationResponse> {
  return mockData;
}

// TODO: respondFriendRequest로 교체
export async function mockRespondFriendRequest(
  friendRequestId: Id,
  accept: boolean,
): Promise<void> {
  mockData = {
    ...mockData,
    notifications: mockData.notifications.map((notification) =>
      notification.type === "FRIEND_REQUEST" &&
      notification.referenceId === friendRequestId &&
      notification.requestStatus === "PENDING"
        ? {
            ...notification,
            requestStatus: accept ? "ACCEPTED" : "REJECTED",
          }
        : notification,
    ),
  };
}
