import type { UserProfile } from "@/types/user";

import { client } from "./client";

/** `GET /users/me` 내 정보 조회. */
export function getMe(): Promise<UserProfile> {
  return client.get<UserProfile>("/users/me");
}

/** `PATCH /users/me` 요청. 보낸 필드만 수정한다. 초기 설정 전에는 `studentId`·`department`가 모두 필요하다. */
export interface UpdateMeRequest {
  /** 2~10자의 한글·영문·숫자. */
  nickname?: string;
  /** 숫자 10자리. */
  studentId?: string;
  /** `getDepartments()` 목록의 값 그대로. */
  department?: string;
  /** 최대 50자. 빈 문자열이면 삭제. */
  statusMessage?: string;
  marketingAgreed?: boolean;
}

/** `PATCH /users/me` 회원정보 수정(초기 설정 포함). 409 = 이미 사용 중인 닉네임. */
export function updateMe(body: UpdateMeRequest): Promise<UserProfile> {
  return client.patch<UserProfile>("/users/me", body);
}

/** `GET /users/nickname/check` 응답. */
export interface NicknameCheckResponse {
  /** 공백 제거 후 값 */
  nickname: string;
  /** 본인의 현재 닉네임이면 true */
  available: boolean;
}

/** `GET /users/nickname/check` 닉네임 중복 확인. 400 = 형식 오류. */
export function checkNickname(nickname: string): Promise<NicknameCheckResponse> {
  return client.get<NicknameCheckResponse>(
    `/users/nickname/check?nickname=${encodeURIComponent(nickname)}`,
  );
}

/** `GET /departments` 응답. */
export interface DepartmentsResponse {
  /** 가나다순. 목록에 없는 학과를 위한 "기타"는 맨 뒤. */
  departments: string[];
}

/** `GET /departments` 학과 목록 조회. */
export function getDepartments(): Promise<DepartmentsResponse> {
  return client.get<DepartmentsResponse>("/departments");
}
