import { useEffect } from "react";
import {
  ActivityIndicator,
  BackHandler,
  Pressable,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import AppButton from "@/components/common/AppButton";
import BottomSheet from "@/components/common/BottomSheet";
import { theme } from "@/constants/theme";
import { useDepartments } from "@/hooks/useDepartments";

const MAX_SHEET_HEIGHT = 560;
/**
 * 공용 BottomSheet는 완전히 닫히지 않고 최소 높이도 0보다 커야 한다.
 * 접힌 시트(1px)와 그림자가 보이지 않도록 전체를 이만큼 화면 아래로 내린다.
 */
const HIDDEN_OFFSET = 24;

type DepartmentSheetProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  selected: string | null;
  onSelect: (department: string) => void;
};

export default function DepartmentSheet({
  open,
  onOpenChange,
  selected,
  onSelect,
}: DepartmentSheetProps) {
  const { height } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const { data: departments, isError, refetch } = useDepartments();

  // Android 뒤로가기: 시트가 열려 있으면 앱을 나가지 않고 시트만 닫는다.
  useEffect(() => {
    if (!open) return;
    const subscription = BackHandler.addEventListener("hardwareBackPress", () => {
      onOpenChange(false);
      return true;
    });
    return () => subscription.remove();
  }, [open, onOpenChange]);

  return (
    // 접힌 시트도 화면에 남아 있으므로, 스크린 리더가 읽지 않게 숨긴다.
    <View
      pointerEvents={open ? "box-none" : "none"}
      accessibilityViewIsModal={open}
      accessibilityElementsHidden={!open}
      importantForAccessibility={open ? "auto" : "no-hide-descendants"}
      style={styles.overlay}
    >
      <BottomSheet
        label="학과 목록 닫기"
        title="학과 선택"
        expanded={open}
        onExpandedChange={onOpenChange}
        collapsedHeight={1}
        expandedHeight={Math.min(MAX_SHEET_HEIGHT, height * 0.7) + HIDDEN_OFFSET}
        bottomInset={insets.bottom + HIDDEN_OFFSET}
      >
        {departments ? (
          departments.map((department) => {
            const isSelected = department === selected;
            return (
              <Pressable
                key={department}
                accessibilityRole="button"
                accessibilityState={{ selected: isSelected }}
                onPress={() => onSelect(department)}
                style={({ pressed }) => [
                  styles.option,
                  isSelected && styles.selected,
                  pressed && styles.pressed,
                ]}
              >
                <Text style={[styles.optionText, isSelected && styles.selectedText]}>
                  {department}
                </Text>
              </Pressable>
            );
          })
        ) : isError ? (
          <View style={styles.status}>
            <Text style={styles.statusText}>학과 목록을 불러오지 못했어요.</Text>
            <AppButton title="다시 시도" variant="outline" onPress={() => void refetch()} />
          </View>
        ) : (
          <ActivityIndicator color={theme.colors.accent} style={styles.status} />
        )}
      </BottomSheet>
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: { ...StyleSheet.absoluteFill, bottom: -HIDDEN_OFFSET, zIndex: 1 },
  option: {
    minHeight: theme.size.button,
    justifyContent: "center",
    paddingHorizontal: theme.spacing.lg,
    borderRadius: theme.radius.control,
  },
  selected: { backgroundColor: theme.colors.accentLight },
  pressed: { opacity: 0.75 },
  optionText: { ...theme.typography.body, color: theme.colors.textPrimary },
  selectedText: { fontFamily: theme.font.semibold, color: theme.colors.accentDark },
  status: { paddingVertical: theme.spacing.gutter, gap: theme.spacing.lg },
  statusText: {
    ...theme.typography.body,
    color: theme.colors.textSecondary,
    textAlign: "center",
  },
});
