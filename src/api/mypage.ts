import type { UserProfile } from "@/types/user";

import { client } from "./client";
import { mockDepartments } from "./mocks/mypage";

/** `GET /users/me` 내 정보 조회. */
export function getMe(): Promise<UserProfile> {
  return client.get<UserProfile>("/users/me");
}

/** `GET /departments` 응답. */
export interface DepartmentsResponse {
  /** 가나다순. 목록에 없는 학과를 위한 "기타"는 맨 뒤. */
  departments: string[];
}

/** `GET /departments` 학과 목록 조회. 회원정보 수정의 `department`에는 이 목록의 값을 그대로 보낸다. */
export async function getDepartments(): Promise<DepartmentsResponse> {
  // TODO: 로그인 브랜치 머지 후 client.get<DepartmentsResponse>("/departments")로 교체
  return mockDepartments;
}
