import { Image } from "expo-image";
import { ActivityIndicator, Pressable, StyleSheet, Text } from "react-native";

import { theme } from "@/constants/theme";

// 카카오 로그인 디자인 가이드 고정값
// https://developers.kakao.com/docs/latest/ko/kakaologin/design-guide
const KAKAO_CONTAINER = "#FEE500";
const KAKAO_SYMBOL = "#000000";
const KAKAO_LABEL = "rgba(0, 0, 0, 0.85)";
const KAKAO_RADIUS = 12;
const SYMBOL_SIZE = 18;

type KakaoLoginButtonProps = {
  onPress: () => void;
  loading?: boolean;
};

export default function KakaoLoginButton({ onPress, loading = false }: KakaoLoginButtonProps) {
  return (
    <Pressable
      onPress={onPress}
      disabled={loading}
      accessibilityRole="button"
      accessibilityLabel="카카오 로그인"
      accessibilityState={{ disabled: loading, busy: loading }}
      style={({ pressed }) => [styles.button, pressed && styles.pressed]}
    >
      {/* 심볼은 가이드상 필수이고 모양·비율·색을 바꿀 수 없다. 로딩 중에도 그대로 둔다 */}
      <Image
        source={require("./assets/kakao-symbol.svg")}
        style={styles.symbol}
        tintColor={KAKAO_SYMBOL}
        contentFit="contain"
        accessible={false}
      />
      <Text style={styles.label} numberOfLines={1}>
        카카오 로그인
      </Text>
      {loading && <ActivityIndicator color={KAKAO_SYMBOL} style={styles.spinner} />}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: theme.size.button,
    alignSelf: "stretch",
    flexDirection: "row",
    gap: theme.spacing.md,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: theme.spacing.xl,
    borderRadius: KAKAO_RADIUS,
    backgroundColor: KAKAO_CONTAINER,
  },
  pressed: { opacity: 0.8 },
  // 컨테이너를 넓힐 때 심볼과 레이블을 함께 가운데에 둔다 (가이드 허용 배치)
  symbol: { width: SYMBOL_SIZE, height: SYMBOL_SIZE },
  // 폰트는 OS 기본 시스템 서체를 쓰므로 fontFamily를 지정하지 않는다
  label: { fontSize: 16, color: KAKAO_LABEL },
  spinner: { position: "absolute", right: theme.spacing.xl },
});
