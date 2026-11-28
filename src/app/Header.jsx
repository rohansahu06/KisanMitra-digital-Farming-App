
import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  Platform,
} from "react-native";
import { useRouter } from "expo-router";

const COLORS = {
  primary: "#176B45",
  primaryLight: "#EAF4ED",
  text: "#172B22",
  secondary: "#738078",
  border: "#E8EDE8",
  white: "#FFFFFF",
};

export default function Header() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <View style={styles.brandSection}>
        <View style={styles.logo}>
          <Text style={styles.logoText}>K</Text>
        </View>

        <View style={styles.brandInfo}>
          <Text style={styles.brandName}>KisanMitra</Text>
          <Text style={styles.tagline}>SMART FARMING, BETTER FUTURE</Text>
        </View>
      </View>

      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Open notifications"
        onPress={() => router.push("/notification")}
        style={({ pressed }) => [
          styles.notificationButton,
          pressed && styles.pressed,
        ]}
      >
        <Text style={styles.notificationIcon}>♧</Text>

        <View style={styles.notificationDot} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    minHeight: 76,
    backgroundColor: COLORS.white,
    paddingHorizontal: 20,
    paddingVertical: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    ...Platform.select({
      web: {
        position: "sticky",
        top: 0,
        zIndex: 100,
      },
    }),
  },

  brandSection: {
    flexDirection: "row",
    alignItems: "center",
    gap: 11,
  },

  logo: {
    width: 43,
    height: 43,
    borderRadius: 13,
    backgroundColor: COLORS.primary,
    justifyContent: "center",
    alignItems: "center",
  },

  logoText: {
    color: COLORS.white,
    fontSize: 25,
    fontWeight: "800",
  },

  brandInfo: {
    justifyContent: "center",
    gap: 3,
  },

  brandName: {
    color: COLORS.text,
    fontSize: 19,
    fontWeight: "800",
    letterSpacing: -0.5,
  },

  tagline: {
    color: COLORS.secondary,
    fontSize: 8,
    fontWeight: "700",
    letterSpacing: 1.1,
  },

  notificationButton: {
    width: 43,
    height: 43,
    borderRadius: 13,
    backgroundColor: COLORS.primaryLight,
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
  },

  notificationIcon: {
    color: COLORS.primary,
    fontSize: 25,
    fontWeight: "700",
  },

  notificationDot: {
    position: "absolute",
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#E05252",
    top: 9,
    right: 9,
    borderWidth: 1,
    borderColor: COLORS.white,
  },

  pressed: {
    opacity: 0.7,
  },
});
