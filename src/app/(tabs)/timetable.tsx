import { useState } from "react";
import { StyleSheet, Text, View } from "react-native";

import BottomSheet from "@/components/common/BottomSheet";
import { theme } from "@/constants/theme";

export default function TimetableScreen() {
  const [expanded, setExpanded] = useState(false);

  return (
    <View style={styles.container}>
      <Text>시간표 화면</Text>
      <BottomSheet
        label="시간표 바텀시트"
        expanded={expanded}
        onExpandedChange={setExpanded}
        collapsedHeight={98}
        expandedHeight={580}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: theme.colors.background,
  },
});
