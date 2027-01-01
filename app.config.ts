import type { ConfigContext, ExpoConfig } from "expo/config";

/** 키 없이 빌드하면 안 되는 EAS 프로필. 카카오 로그인이 안 되는 앱이 배포되는 것을 막는다. */
const KEY_REQUIRED_PROFILES = ["preview", "production"];

/** 배포용 EAS 빌드는 멈추고, 나머지는 경고만 띄운다. */
function reportMissingKey() {
  // EAS_BUILD와 EAS_BUILD_PROFILE은 EAS 빌드 서버에만 있다.
  const { EAS_BUILD, EAS_BUILD_PROFILE, EXPO_NO_DOTENV } = process.env;

  if (EAS_BUILD_PROFILE && KEY_REQUIRED_PROFILES.includes(EAS_BUILD_PROFILE)) {
    throw new Error(
      `EXPO_PUBLIC_KAKAO_NATIVE_APP_KEY가 없어 ${EAS_BUILD_PROFILE} 빌드를 멈춥니다. EAS의 ${EAS_BUILD_PROFILE} 환경 변수에 등록하세요.`,
    );
  }

  // EAS CLI는 빌드를 준비하며 로컬 .env를 끄고 설정을 읽는다. 이때는 키가 있어도 보이지 않으므로 경고하지 않는다.
  if (EXPO_NO_DOTENV && !EAS_BUILD) return;

  console.warn(
    "EXPO_PUBLIC_KAKAO_NATIVE_APP_KEY가 없어 카카오 로그인 설정을 뺍니다. 이대로 만든 빌드에서는 카카오 로그인이 되지 않습니다.",
  );
}

/**
 * 고정 설정은 `app.json`에 두고, 환경 변수가 필요한 카카오 플러그인만 여기서 더한다.
 * 저장소가 공개라 네이티브 앱 키는 커밋하지 않는다.
 *
 * `app.json`의 `ios.networkInspector: false`는 카카오 로그인 때문이다. 켜면 iOS 개발 빌드에서 Expo 네트워크 인스펙터가
 * 카카오 SDK(Alamofire)의 요청 콜백을 다른 큐에서 불러, 토큰을 받을 때 앱이 강제 종료된다(expo-modules-core 58.1.0).
 * 수정 PR(https://github.com/expo/expo/pull/53735)이 배포되면 이 설정을 지운다.
 */
export default ({ config }: ConfigContext): ExpoConfig => {
  // name·slug 등 필수 값은 app.json에 있다.
  const baseConfig = config as ExpoConfig;
  const nativeAppKey = process.env.EXPO_PUBLIC_KAKAO_NATIVE_APP_KEY;

  // 플러그인은 키가 없으면 에러를 던진다. 키 없이도 개발 서버와 CI가 돌도록 플러그인만 뺀다.
  if (!nativeAppKey) {
    reportMissingKey();
    return baseConfig;
  }

  return {
    ...baseConfig,
    plugins: [
      ...(baseConfig.plugins ?? []),
      [
        "@react-native-kakao/core",
        {
          nativeAppKey,
          android: { authCodeHandlerActivity: true },
          ios: { handleKakaoOpenUrl: true },
        },
      ],
    ],
  };
};
