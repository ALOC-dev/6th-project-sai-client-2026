import type { Id, LocalDateTime } from "./common";

/** 다른 타입에 끼워 쓰는 최소 사용자 정보. 알림 actor, 채팅 참여자 등. */
export interface UserSummary {
  userId: Id;
  /** UK, 최대 20자. 친구 검색·초대 링크에 사용. */
  nickname: string;
}

/** `GET /users/me`, `PATCH /users/me`, `PUT /users/me/profile-image` 응답. */
export interface UserProfile extends UserSummary {
  profileImageUrl: string | null;
  /** 최대 50자. */
  statusMessage: string | null;
  /** 학번. 초기 설정 전이면 null(앱을 다시 켤 때 초기 설정 여부를 이 API로 확인하므로 실제로 null이 온다). */
  studentId: string | null;
  /** 학과. 초기 설정 전이면 null. */
  department: string | null;
  /** 초기 설정 완료 여부(학번·학과가 모두 있으면 true). 앱을 다시 켰을 때 초기 설정 화면 분기에 쓴다. */
  profileCompleted: boolean;
  /** 마케팅 정보 수신 동의 여부 */
  marketingAgreed: boolean;
  /** 마케팅 수신 동의 일시. 동의하지 않았으면 null. */
  marketingAgreedAt: LocalDateTime | null;
  /** 가입 일시 */
  createdAt: LocalDateTime;
}
