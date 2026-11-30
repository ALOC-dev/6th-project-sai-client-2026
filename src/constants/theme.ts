import { colors } from "./colors";

const font = {
  regular: "Pretendard-Regular",
  semibold: "Pretendard-SemiBold",
  bold: "Pretendard-Bold",
} as const;

export const theme = {
  colors: {
    ...colors,
    ink: colors.buttonText,
    accent: colors.buttonPrimary,
    accentPressed: colors.primary,
    accentDark: colors.buttonPressed,
    fieldError: "#FD645B",
    navigationInk: "#000000",
  },
  font,
  typography: {
    heading: { fontFamily: font.semibold, fontSize: 24, lineHeight: 34 },
    cardHeading: { fontFamily: font.semibold, fontSize: 20, lineHeight: 29 },
    cardTitle: { fontFamily: font.semibold, fontSize: 18, lineHeight: 26 },
    button: { fontFamily: font.semibold, fontSize: 16, lineHeight: 23 },
    body: { fontFamily: font.regular, fontSize: 16, lineHeight: 23 },
    label: { fontFamily: font.semibold, fontSize: 14, lineHeight: 20 },
    small: { fontFamily: font.regular, fontSize: 14, lineHeight: 20 },
    tag: { fontFamily: font.semibold, fontSize: 13, lineHeight: 19 },
    caption: { fontFamily: font.regular, fontSize: 12, lineHeight: 17 },
    meta: { fontFamily: font.semibold, fontSize: 12, lineHeight: 17 },
    compactMeta: { fontFamily: font.semibold, fontSize: 11, lineHeight: 16 },
    tab: { fontFamily: font.regular, fontSize: 10, lineHeight: 15 },
  },
  spacing: { xxs: 3, xs: 4, chipVertical: 5, sm: 6, md: 8, lg: 12, xl: 16, gutter: 20 },
  radius: { control: 8, pill: 18 },
  border: { default: 1, focus: 2 },
  size: {
    input: 52,
    button: 48,
    compactButton: 72,
    icon: 24,
    backIcon: 22,
    headerAction: 40,
    compactCard: 77,
    navigationMaxWidth: 402,
  },
} as const;
