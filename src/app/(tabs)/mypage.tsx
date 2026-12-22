import { Pressable, StyleSheet, Text, View } from "react-native";

import { useLogout } from "@/hooks/useLogout";

export default function MyPageScreen() {
  const { mutate: logout, isPending } = useLogout();

  return (
    <View style={styles.container}>
      <Text>마이페이지 화면</Text>
      {/* TODO: 로그아웃 버튼 - 마이페이지 설정 화면이 생기면 그쪽으로 옮긴다 */}
      <Pressable
        accessibilityRole="button"
        disabled={isPending}
        onPress={() => logout()}
        style={styles.button}
      >
        <Text>{isPending ? "로그아웃 중…" : "로그아웃"}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 16,
  },
  button: { paddingHorizontal: 20, paddingVertical: 12, borderWidth: 1, borderRadius: 8 },
});
