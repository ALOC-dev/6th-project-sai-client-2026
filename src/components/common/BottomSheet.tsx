import GorhomBottomSheet, {
  BottomSheetBackdrop,
  BottomSheetScrollView,
  type BottomSheetBackdropProps,
} from "@gorhom/bottom-sheet";
import { useCallback, useMemo, type ReactNode } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { theme } from "@/constants/theme";

type BottomSheetProps = {
  /** Accessible name for the drag handle. */
  label: string;
  expanded: boolean;
  onExpandedChange: (expanded: boolean) => void;
  /** Total sheet heights in logical pixels, including the handle. Expanded height must exceed collapsed height. */
  collapsedHeight: number;
  expandedHeight: number;
  title?: string;
  rightAction?: ReactNode;
  /** Summary displayed under the header at the collapsed snap point. */
  collapsedContent?: ReactNode;
  /** Scrollable content displayed at the expanded snap point. */
  children?: ReactNode;
  /** Set to 0 when a parent navigator already keeps the sheet above the bottom safe area. */
  bottomInset?: number;
};

function SheetBackdrop(props: BottomSheetBackdropProps) {
  return (
    <BottomSheetBackdrop
      {...props}
      appearsOnIndex={1}
      disappearsOnIndex={0}
      opacity={0.32}
      pressBehavior="collapse"
      accessibilityLabel="바텀시트 접기"
      accessibilityHint="누르면 바텀시트가 접힙니다"
    />
  );
}

export default function BottomSheet({
  label,
  expanded,
  onExpandedChange,
  collapsedHeight,
  expandedHeight,
  title,
  rightAction,
  collapsedContent,
  children,
  bottomInset,
}: BottomSheetProps) {
  const insets = useSafeAreaInsets();
  const snapPoints = useMemo(
    () => [collapsedHeight, expandedHeight],
    [collapsedHeight, expandedHeight],
  );

  const handleIndexChange = useCallback(
    (index: number) => {
      const nextExpanded = index === 1;
      if (index >= 0 && nextExpanded !== expanded) onExpandedChange(nextExpanded);
    },
    [expanded, onExpandedChange],
  );

  const renderHandle = useCallback(
    () => (
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={label}
        accessibilityState={{ expanded }}
        onPress={() => onExpandedChange(!expanded)}
        style={styles.handleArea}
      >
        <View style={styles.handle} />
      </Pressable>
    ),
    [expanded, label, onExpandedChange],
  );

  return (
    <GestureHandlerRootView pointerEvents="box-none" style={styles.overlay}>
      <GorhomBottomSheet
        index={expanded ? 1 : 0}
        snapPoints={snapPoints}
        animateOnMount={false}
        enableDynamicSizing={false}
        enableOverDrag={false}
        onChange={handleIndexChange}
        handleComponent={renderHandle}
        backdropComponent={SheetBackdrop}
        style={styles.sheet}
        backgroundStyle={styles.background}
        accessible={false}
      >
        <View
          style={[
            styles.body,
            {
              paddingLeft: Math.max(theme.spacing.gutter, insets.left),
              paddingRight: Math.max(theme.spacing.gutter, insets.right),
            },
          ]}
        >
          {(title || rightAction != null) && (
            <View style={styles.header}>
              {title ? (
                <Text accessibilityRole="header" style={styles.title}>
                  {title}
                </Text>
              ) : null}
              <View style={styles.action}>{rightAction}</View>
            </View>
          )}
          {!expanded && collapsedContent}
          <BottomSheetScrollView
            style={[styles.scroll, !expanded && styles.hidden]}
            contentContainerStyle={{
              paddingBottom: theme.spacing.xl + (bottomInset ?? insets.bottom),
            }}
            keyboardShouldPersistTaps="handled"
            contentInsetAdjustmentBehavior="never"
          >
            {children}
          </BottomSheetScrollView>
        </View>
      </GorhomBottomSheet>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  overlay: { ...StyleSheet.absoluteFill, zIndex: 1 },
  sheet: { boxShadow: "0 -4px 16px rgba(0, 0, 0, 0.08)" },
  background: {
    backgroundColor: theme.colors.surface,
    borderRadius: 0,
    borderTopLeftRadius: 22,
    borderTopRightRadius: 22,
  },
  handleArea: { height: 44, paddingTop: 12, alignItems: "center" },
  handle: { width: 34, height: 4, borderRadius: 2, backgroundColor: theme.colors.border },
  body: { flex: 1, minHeight: 0 },
  header: {
    minHeight: theme.size.headerAction,
    flexDirection: "row",
    alignItems: "center",
    gap: theme.spacing.lg,
  },
  title: { ...theme.typography.cardHeading, flex: 1, color: theme.colors.textPrimary },
  action: { marginLeft: "auto" },
  scroll: { flex: 1, minHeight: 0 },
  hidden: { display: "none" },
});
