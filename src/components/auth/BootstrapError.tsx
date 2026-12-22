import { ActivityIndicator, Pressable, StyleSheet, Text, View } from "react-native";

import { signOutLocally } from "@/hooks/useAuth";

interface Props {
  /** 다시 불러오는 중이면 버튼을 막고 로딩을 보여 준다. */
  retrying: boolean;
  onRetry: () => void;
}

/** 앱을 다시 켰을 때 내 정보를 불러오지 못한 경우. TODO: theme.ts·공용 버튼이 생기면 교체 */
export function BootstrapError({ retrying, onRetry }: Props) {
  return (
    <View style={styles.container}>
      <Text>정보를 불러오지 못했어요. 네트워크를 확인해 주세요.</Text>
      <Pressable
        accessibilityRole="button"
        accessibilityState={{ busy: retrying }}
        disabled={retrying}
        onPress={onRetry}
        style={styles.button}
      >
        {retrying ? <ActivityIndicator /> : <Text>다시 시도</Text>}
      </Pressable>
      {/* 재시도로 해결되지 않을 때 빠져나갈 길. 서버 로그아웃은 하지 않는다(기기 등록 유지). */}
      <Pressable accessibilityRole="button" onPress={() => void signOutLocally()}>
        <Text style={styles.link}>로그인 화면으로</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", justifyContent: "center", gap: 16, padding: 24 },
  button: { paddingHorizontal: 20, paddingVertical: 12, borderWidth: 1, borderRadius: 8 },
  link: { textDecorationLine: "underline" },
});
