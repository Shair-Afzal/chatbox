import { Platform, StyleSheet, Text } from "react-native";

import { useTheme } from "@/hooks/use-theme";

export function ThemedText({ style, type = "default", themeColor, ...rest }) {
  const theme = useTheme();

  return (
    <Text
      style={[
        { color: theme[themeColor ?? "text"] },
        type === "default" && styles.default,
        type === "title" && styles.title,
        type === "small" && styles.small,
        type === "smallBold" && styles.smallBold,
        type === "subtitle" && styles.subtitle,
        type === "link" && styles.link,
        type === "linkPrimary" && styles.linkPrimary,
        type === "code" && styles.code,
        style,
      ]}
      {...rest}
    />
  );
}

const styles = StyleSheet.create({
  small: {
    fontSize: 14,
    lineHeight: 20,
    fontWeight: 500,
  },
  smallBold: {
    fontSize: 14,
    lineHeight: 20,
    fontWeight: 700,
  },
  default: {
    fontSize: 16,
    lineHeight: 24,
    fontWeight: 500,
  },
  title: {
    fontSize: 48,
    lineHeight: 58,
    fontWeight: 700,
    fontFamily: Platform.select({
      ios: "system-ui",
      default: "normal",
      web: "var(--font-display)",
    }),
  },
  subtitle: {
    fontSize: 20,
    fontWeight: 600,
    fontFamily: Platform.select({
      ios: "system-ui",
      default: "normal",
      web: "var(--font-display)",
    }),
  },
  link: {
    lineHeight: 30,
    fontSize: 16,
    color: "#0a7ea4",
  },
  linkPrimary: {
    lineHeight: 30,
    fontSize: 16,
    color: "#05a318",
  },
  code: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    backgroundColor: "#f0f0f0",
    borderRadius: 6,
    fontFamily: Platform.select({
      ios: "Menlo",
      default: "monospace",
      web: "var(--font-mono)",
    }),
  },
});
