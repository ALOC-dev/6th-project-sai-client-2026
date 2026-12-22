import type { ConfigContext, ExpoConfig } from "expo/config";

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
    console.warn(
      "EXPO_PUBLIC_KAKAO_NATIVE_APP_KEY가 없어 카카오 로그인 설정을 뺍니다. 이대로 만든 빌드에서는 카카오 로그인이 되지 않습니다.",
    );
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
