import { StyleSheet, Text, View } from "react-native";

import { theme } from "@/constants/theme";

type ScheduleBlock = {
  id: string;
  title: string;
  start: number;
  end: number;
  type: "previous" | "free" | "next";
};

type ScheduleTimelineProps = {
  startHour: number;
  endHour: number;
  currentTime: number;
  blocks: ScheduleBlock[];
};

const HOUR_HEIGHT = 44;

export default function ScheduleTimeline({
  startHour,
  endHour,
  currentTime,
  blocks,
}: ScheduleTimelineProps) {
  const hours = Array.from({ length: endHour - startHour + 1 }, (_, index) => startHour + index);

  const timelineHeight = (endHour - startHour) * HOUR_HEIGHT;

  const getPosition = (minutes: number) => ((minutes - startHour * 60) / 60) * HOUR_HEIGHT;

  const nowPosition = getPosition(currentTime);

  return (
    <View style={styles.container}>
      <View style={[styles.timeline, { height: timelineHeight }]}>
        {hours.map((hour) => (
          <View key={hour} style={[styles.hourRow, { top: getPosition(hour * 60) }]}>
            <Text style={styles.hourText}>{String(hour).padStart(2, "0")}:00</Text>
            <View style={styles.gridLine} />
          </View>
        ))}

        {blocks.map((block) => (
          <View
            key={block.id}
            style={[
              styles.block,
              styles[block.type],
              {
                top: getPosition(block.start),
                height: getPosition(block.end) - getPosition(block.start),
              },
            ]}
          >
            <Text style={styles.blockText}>{block.title}</Text>
          </View>
        ))}

        {nowPosition >= 0 && nowPosition <= timelineHeight && (
          <View style={[styles.nowRow, { top: nowPosition }]}>
            <View style={styles.nowLine} />
            <View style={styles.nowBadge}>
              <Text style={styles.nowText}>NOW</Text>
            </View>
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: theme.spacing.xl,
    paddingHorizontal: theme.spacing.sm,
  },
  timeline: {
    position: "relative",
  },
  hourRow: {
    position: "absolute",
    left: 0,
    right: 0,
    flexDirection: "row",
    alignItems: "center",
    transform: [{ translateY: -8 }],
  },
  hourText: {
    ...theme.typography.caption,
    color: theme.colors.textSecondary,
    width: 44,
  },
  gridLine: {
    flex: 1,
    height: 1,
    backgroundColor: theme.colors.border,
  },
  block: {
    position: "absolute",
    left: 44,
    right: 0,
    borderRadius: theme.radius.control,
    justifyContent: "center",
    alignItems: "center",
  },
  previous: {
    backgroundColor: theme.colors.border,
  },
  free: {
    backgroundColor: theme.colors.surface,
    borderWidth: theme.border.default,
    borderColor: theme.colors.accent,
    borderStyle: "dashed",
  },
  next: {
    backgroundColor: theme.colors.accent,
  },
  blockText: {
    ...theme.typography.caption,
    color: theme.colors.textPrimary,
  },
  nowRow: {
    position: "absolute",
    left: 44,
    right: 0,
    flexDirection: "row",
    alignItems: "center",
    transform: [{ translateY: -9 }],
    zIndex: 1,
  },
  nowLine: {
    flex: 1,
    height: 1,
    backgroundColor: theme.colors.accentDark,
  },
  nowBadge: {
    backgroundColor: theme.colors.accentDark,
    paddingHorizontal: theme.spacing.sm,
    borderRadius: theme.radius.control,
  },
  nowText: {
    ...theme.typography.compactMeta,
    color: theme.colors.surface,
  },
});
