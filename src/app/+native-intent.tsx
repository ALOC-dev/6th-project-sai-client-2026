import type { NativeIntent } from "expo-router";

/** 카카오 로그인을 마치고 앱으로 돌아오는 URL: `kakao{네이티브 앱 키}://oauth?...` */
const KAKAO_OAUTH_URL = /^kakao[^:/]*:\/\/oauth/;

/**
 * 앱으로 들어온 URL을 Expo Router가 화면 주소로 해석하기 전에 거른다.
 *
 * 카카오 복귀 URL은 카카오 SDK가 네이티브에서 처리하지만 Expo Router에도 전달된다.
 * 그대로 두면 `/oauth` 화면을 찾다가 Unmatched Route가 뜬다.
 */
export const redirectSystemPath: NonNullable<NativeIntent["redirectSystemPath"]> = ({
  path,
  initial,
}) => {
  if (!KAKAO_OAUTH_URL.test(path)) return path;

  // 앱이 켜져 있으면 지금 화면에 머문다. 이동은 로그인이 끝난 뒤 `_layout.tsx`의 가드가 맡는다.
  // 이 URL로 앱이 새로 켜졌으면 평소처럼 첫 화면에서 시작한다.
  return initial ? "/" : null;
};
