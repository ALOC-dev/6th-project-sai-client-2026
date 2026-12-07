import { router } from "expo-router";
import { Button, Text, View } from "react-native";

export default function LoginScreen() {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Text>로그인 화면</Text>

      <Button title="홈 화면으로 이동" onPress={() => router.replace("/(tabs)")} />
    </View>
  );
}
