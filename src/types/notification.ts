import type { CursorResponse, Id, LocalDateTime } from "./common";
import type { FriendRequestStatus } from "./friend";

export type NotificationType = "FRIEND_REQUEST" | "FRIEND_ACCEPTED" | "POKE" | "CHAT_INVITE";

export interface NotificationActor {
  userId: Id;
  nickname: string;
  profileImageUrl: string | null;
}

// TODO: BE 상세 Response 명세 확인 후 필드 확정
export interface Notification {
  notificationId: Id;
  type: NotificationType;
  actor: NotificationActor;
  referenceId: Id | null;
  requestStatus: FriendRequestStatus | null;
  isRead: boolean;
  createdAt: LocalDateTime;
}

export type NotificationResponse = CursorResponse<"notifications", Notification>;
