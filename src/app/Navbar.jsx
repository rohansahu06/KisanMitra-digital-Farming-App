
import React from "react";
import {
  View,
  Text,
  Pressable,
  StyleSheet,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { usePathname, useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const COLORS = {
  primary: "#245C3A",
  white: "#FFFFFF",
  muted: "#8A968C",
  background: "#F7F9F5",
  border: "#E7ECE5",
  lightGreen: "#EAF2E9",
};

const tabs = [
  {
    label: "Home",
    icon: "home-outline",
    activeIcon: "home",
    route: "/",
  },
  {
    label: "Dashboard",
    icon: "grid-outline",
    activeIcon: "grid",
    route: "/dashboard",
  },
  {
    label: "Explore",
    icon: "compass-outline",
    activeIcon: "compass",
    route: "/explore",
  },
  {
    label: "Market",
    icon: "trending-up-outline",
    activeIcon: "trending-up",
    route: "/market",
  },
  {
    label: "Profile",
    icon: "person-outline",
    activeIcon: "person",
    route: "/profile",
  },
];

export default function Navbar() {
  const router = useRouter();
  const pathname = usePathname();
  const insets = useSafeAreaInsets();

  return (
    <View
      style={[
        styles.container,
        { paddingBottom: Math.max(insets.bottom, 10) },
      ]}
    >
      {tabs.map((tab) => {
        const active = pathname === tab.route;

        return (
          <Pressable
            key={tab.label}
            style={({ pressed }) => [
              styles.tab,
              pressed && styles.pressed,
            ]}
            onPress={() => {
              if (!active) {
                router.replace(tab.route);
              }
            }}
            accessibilityRole="button"
            accessibilityLabel={tab.label}
            accessibilityState={{ selected: active }}
          >
            <View
              style={[
                styles.iconContainer,
                active && styles.activeIconContainer,
              ]}
            >
              <Ionicons
                name={active ? tab.activeIcon : tab.icon}
                size={22}
                color={active ? COLORS.primary : COLORS.muted}
              />
            </View>

            <Text
              style={[
                styles.label,
                active && styles.activeLabel,
              ]}
            >
              {tab.label}
            </Text>

            {active && <View style={styles.activeIndicator} />}
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
    backgroundColor: COLORS.white,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    paddingTop: 9,
    paddingHorizontal: 8,
  },

  tab: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    minHeight: 55,
  },

  iconContainer: {
    width: 43,
    height: 32,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },

  activeIconContainer: {
    backgroundColor: COLORS.lightGreen,
  },

  label: {
    fontSize: 9,
    fontWeight: "600",
    color: COLORS.muted,
    marginTop: 3,
  },

  activeLabel: {
    color: COLORS.primary,
    fontWeight: "800",
  },

  activeIndicator: {
    position: "absolute",
    bottom: -5,
    width: 17,
    height: 3,
    borderRadius: 3,
    backgroundColor: COLORS.primary,
  },

  pressed: {
    opacity: 0.65,
  },
});
