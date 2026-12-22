/** 사용자가 로그인을 그만둔 경우의 에러 코드. 창을 닫음(Cancelled), 동의 화면에서 거부함(AccessDenied). */
const CANCEL_CODES = ["Cancelled", "AccessDenied"];

let initPromise: Promise<void> | null = null;

/** 앱을 켠 뒤 첫 로그인 때 한 번만 초기화한다. 실패하면 다음 시도에서 다시 초기화한다. */
function initializeOnce(): Promise<void> {
  initPromise ??= initialize().catch((error: unknown) => {
    initPromise = null;
    throw error;
  });
  return initPromise;
}

async function initialize(): Promise<void> {
  const nativeAppKey = process.env.EXPO_PUBLIC_KAKAO_NATIVE_APP_KEY;
  if (!nativeAppKey) throw new Error("카카오 네이티브 앱 키가 설정되지 않았습니다.");

  const { initializeKakaoSDK } = await import("@react-native-kakao/core");
  await initializeKakaoSDK(nativeAppKey);
}

function isCancelled(error: unknown): boolean {
  const code = (error as { code?: unknown } | null)?.code;
  return typeof code === "string" && CANCEL_CODES.includes(code);
}

/**
 * 카카오 SDK로 로그인해 카카오 액세스 토큰을 받는다. 사용자가 취소하면 null을 반환한다.
 * 카카오톡이 있으면 카카오톡으로, 없으면 카카오계정 웹 화면으로 로그인한다.
 *
 * SDK는 여기서만 동적으로 불러온다. 네이티브 모듈이 없는 Expo Go에서는 import만 해도 에러가 나서,
 * 파일 위쪽에서 import하면 앱 전체가 열리지 않는다.
 */
export async function getKakaoAccessToken(): Promise<string | null> {
  await initializeOnce();
  const { login } = await import("@react-native-kakao/user");

  try {
    const { accessToken } = await login();
    return accessToken;
  } catch (error) {
    if (isCancelled(error)) return null;
    throw error;
  }
}
