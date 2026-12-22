import type { UserSummary } from "@/types/user";

import { client } from "./client";
import type { AuthTokens } from "./tokenStorage";

/** `POST /auth/kakao` 응답. */
export interface KakaoLoginResponse extends AuthTokens {
  /** 이번 요청으로 새로 가입했는지 */
  isNewUser: boolean;
  /** 초기 설정(학번·학과) 완료 여부. false면 초기 설정 화면으로 보낸다. */
  profileCompleted: boolean;
  user: UserSummary & { profileImageUrl: string | null };
}

/** 카카오 SDK로 받은 액세스 토큰으로 로그인(없으면 자동 가입). 401 = 유효하지 않은 카카오 토큰. */
export function kakaoLogin(kakaoAccessToken: string): Promise<KakaoLoginResponse> {
  return client.post<KakaoLoginResponse>("/auth/kakao", { kakaoAccessToken }, { auth: false });
}

export interface LogoutRequest {
  refreshToken: string;
  /** 보내면 이 기기의 푸시 등록도 해제된다. */
  pushToken?: string;
}

/** 리프레시 토큰 폐기. 로그아웃 버튼을 눌렀을 때만 호출한다(강제 로그아웃 때는 호출하지 않음). */
export function logout(body: LogoutRequest): Promise<void> {
  return client.post<void>("/auth/logout", body);
}

/** `POST /dev/token` 응답. 리프레시 토큰은 주지 않는다. */
export interface DevTokenResponse extends UserSummary {
  accessToken: string;
}

/**
 * TODO: 개발용 임시 로그인. 카카오 SDK 연동 후 제거
 * 카카오 로그인 없이 kakaoId의 테스트 사용자(없으면 가입) 접근 토큰을 받는다. 서버 local 프로필에서만 열린다.
 */
export function issueDevToken(kakaoId: number): Promise<DevTokenResponse> {
  return client.post<DevTokenResponse>("/dev/token", { kakaoId }, { auth: false });
}
