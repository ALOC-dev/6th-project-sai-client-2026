import type { UserProfile } from "@/types/user";

import { client } from "./client";

/** `GET /users/me` 내 정보 조회. */
export function getMe(): Promise<UserProfile> {
  return client.get<UserProfile>("/users/me");
}
