// app/(tabs)/_layout.tsx
import React from "react";
import { Tabs } from "expo-router";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Platform,
  ViewStyle,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

type BtnProps = {
  onPress?: () => void;
  onLongPress?: () => void;
  accessibilityRole?: any;
  accessibilityState?: { selected?: boolean } | undefined;
  accessibilityLabel?: string | undefined;
  testID?: string | undefined;
  style?: ViewStyle;
  delayLongPress?: number | undefined | null;
};

type GlyphName = keyof typeof Ionicons.glyphMap;

/** Pill-style tab (Home / Rewards / Leaderboard / Profile) */
function PillTabButton({
  props,
  label,
  iconName,
}: {
  props: BtnProps;
  label: string;
  iconName: GlyphName;
}) {
  const {
    onPress,
    onLongPress,
    accessibilityRole,
    accessibilityState,
    accessibilityLabel,
    testID,
    style,
    delayLongPress,
  } = props;

  const focused = !!accessibilityState?.selected;

  return (
    <TouchableOpacity
      onPress={onPress}
      onLongPress={onLongPress}
      accessibilityRole={accessibilityRole}
      accessibilityState={accessibilityState}
      accessibilityLabel={accessibilityLabel}
      testID={testID}
      delayLongPress={delayLongPress ?? undefined}
      style={[styles.tabBtn, style]}
      activeOpacity={0.9}
    >
      <View style={[styles.pill, focused && styles.pillActive]}>
        <Ionicons
          name={iconName}
          size={20}
          color={focused ? "#1E88E5" : "#999"}
          style={{ marginRight: 6 }}
        />
        <Text style={[styles.pillLabel, focused && styles.pillLabelActive]}>
          {label}
        </Text>
      </View>
    </TouchableOpacity>
  );
}

/** Center floating camera button (no label) */
function ScanFabButton({ props }: { props: BtnProps }) {
  const {
    onPress,
    onLongPress,
    accessibilityRole,
    accessibilityState,
    accessibilityLabel,
    testID,
    style,
    delayLongPress,
  } = props;

  return (
    <TouchableOpacity
      onPress={onPress}
      onLongPress={onLongPress}
      accessibilityRole={accessibilityRole}
      accessibilityState={accessibilityState}
      accessibilityLabel={accessibilityLabel ?? "Open scanner"}
      testID={testID}
      delayLongPress={delayLongPress ?? undefined}
      style={[styles.scanBtnWrapper, style]}
      activeOpacity={0.9}
    >
      <View style={styles.scanBtnInner}>
        <Ionicons name="camera" size={28} color="#fff" />
      </View>
      {/* Intentionally no "Scan" text */}
    </TouchableOpacity>
  );
}

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false, // we render labels in custom buttons
        tabBarStyle: styles.tabBar,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarButton: (props) => (
            <PillTabButton props={props as BtnProps} label="Home" iconName="home-outline" />
          ),
        }}
      />
      <Tabs.Screen
        name="rewards"
        options={{
          title: "Rewards",
          tabBarButton: (props) => (
            <PillTabButton props={props as BtnProps} label="Rewards" iconName="gift-outline" />
          ),
        }}
      />
      <Tabs.Screen
        name="scan"
        options={{
          title: "Scan",
          tabBarButton: (props) => <ScanFabButton props={props as BtnProps} />,
        }}
      />
      <Tabs.Screen
        name="leaderboard"
        options={{
          title: "Leaderboard",
          tabBarButton: (props) => (
            <PillTabButton
              props={props as BtnProps}
              label="Leaderboard"
              iconName="trophy-outline"
            />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
          tabBarButton: (props) => (
            <PillTabButton props={props as BtnProps} label="Profile" iconName="person-outline" />
          ),
        }}
      />
    </Tabs>
  );
}

const webShadow: ViewStyle =
  Platform.OS === "web"
    ? { boxShadow: "0 6px 16px rgba(0,0,0,0.25)" }
    : {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.25,
        shadowRadius: 10,
        elevation: 10,
      };

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: "#fff",
    borderTopColor: "#e9ecef",
    borderTopWidth: 1,
    height: Platform.select({ ios: 76, android: 72, web: 72 }),
    paddingTop: 8,
    paddingBottom: Platform.select({ ios: 14, android: 8, web: 8 }),
  },

  // generic tab button container
  tabBtn: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },

  // pill for active/inactive tabs
  pill: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderRadius: 16,
  },
  pillActive: { backgroundColor: "#e3f2fd" },
  pillLabel: { fontSize: 10, color: "#999" },
  pillLabelActive: { color: "#1E88E5", fontWeight: "600" },

  // center FAB
  scanBtnWrapper: {
    flex: 1,
    alignItems: "center",
    justifyContent: "flex-end", // anchor at bottom of tab cell
  },
  scanBtnInner: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: "#333",
    alignItems: "center",
    justifyContent: "center",
    // raise the icon a bit above bar; make more negative to go higher
    transform: [{ translateY: -18 }],
    ...webShadow,
  },
});
