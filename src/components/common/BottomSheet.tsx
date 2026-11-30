import { useMemo, type ReactNode } from "react";
import { PanResponder, Pressable, StyleSheet, View } from "react-native";

import { theme } from "@/constants/theme";

type BottomSheetProps = {
  label: string;
  expanded: boolean;
  onExpandedChange: (expanded: boolean) => void;
  collapsedHeight: number;
  expandedHeight: number;
  children?: ReactNode;
};

export default function BottomSheet({
  label,
  expanded,
  onExpandedChange,
  collapsedHeight,
  expandedHeight,
  children,
}: BottomSheetProps) {
  const panResponder = useMemo(
    () =>
      PanResponder.create({
        onMoveShouldSetPanResponderCapture: (_, { dx, dy }) =>
          Math.abs(dy) > 8 && Math.abs(dy) > Math.abs(dx),
        onPanResponderRelease: (_, { dy }) => {
          if (Math.abs(dy) >= 24) onExpandedChange(dy < 0);
        },
      }),
    [onExpandedChange],
  );

  return (
    <View style={[styles.sheet, { height: expanded ? expandedHeight : collapsedHeight }]}>
      <View {...panResponder.panHandlers}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={label}
          accessibilityState={{ expanded }}
          onPress={() => onExpandedChange(!expanded)}
          style={styles.handleArea}
        >
          <View style={styles.handle} />
        </Pressable>
      </View>
      {expanded ? <View style={styles.content}>{children}</View> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  sheet: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    maxHeight: "100%",
    overflow: "hidden",
    backgroundColor: theme.colors.surface,
    borderTopLeftRadius: 22,
    borderTopRightRadius: 22,
    paddingHorizontal: theme.spacing.gutter,
  },
  handleArea: { height: 32, paddingTop: 14, alignItems: "center" },
  handle: { width: 50, height: 4, borderRadius: 2, backgroundColor: theme.colors.border },
  content: { flex: 1, minHeight: 0 },
});
