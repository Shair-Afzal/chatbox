import {
    TabList,
    Tabs,
    TabSlot,
    TabTrigger
} from "expo-router/ui";
import { Pressable, StyleSheet, useColorScheme, View } from "react-native";

import { ThemedText } from "./themed-text";
import { ThemedView } from "./themed-view";

import { Colors, MaxContentWidth, Spacing } from "@/constants/theme";

export default function AppTabs() {
  return (
    <Tabs>
      <TabSlot style={{ height: "100%" }} />
      <TabList asChild>
        <CustomTabList>
          <TabTrigger name="home" href="/" asChild>
            <TabButton>Home</TabButton>
          </TabTrigger>
          <TabTrigger name="explore" href="/explore" asChild>
            <TabButton>Explore</TabButton>
          </TabTrigger>
        </CustomTabList>
      </TabList>
    </Tabs>
  );
}

export function TabButton({ children, isFocused, ...props }) {
  return (
    <Pressable {...props} style={({ pressed }) => pressed && styles.pressed}>
      <ThemedView
        type={isFocused ? "backgroundSelected" : "backgroundElement"}
        style={styles.tabButtonView}
      >
        <ThemedText
          type="small"
          themeColor={isFocused ? "text" : "textSecondary"}
        >
          {children}
        </ThemedText>
      </ThemedView>
    </Pressable>
  );
}

export function CustomTabList(props) {
  const scheme = useColorScheme();
  const color = Colors[scheme === "unspecified" ? "light" : scheme];
  return (
    <View
      style={[
        styles.customTabList,
        {
          borderBottomColor: color.backgroundElement,
        },
      ]}
      {...props}
    />
  );
}

const styles = StyleSheet.create({
  tabButtonView: {
    flex: 1,
    paddingVertical: Spacing.two,
    paddingHorizontal: Spacing.four,
    borderRadius: Spacing.one,
  },
  customTabList: {
    flexDirection: "row",
    gap: Spacing.two,
    paddingHorizontal: MaxContentWidth * 0.1,
    borderBottomWidth: 1,
  },
  pressed: {
    opacity: 0.7,
  },
});
