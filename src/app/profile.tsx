
import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  StatusBar,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";

const GREEN = "#16834A";

const menuItems = [
  {
    title: "My Farm",
    subtitle: "Manage your farm details",
    icon: "leaf-outline",
    color: "#E5F5E9",
    route: "/dashboard",
  },
  {
    title: "My Orders",
    subtitle: "Track your product orders",
    icon: "cube-outline",
    color: "#E8F1FF",
    route: "/krishi-kendra",
  },
  {
    title: "Market Updates",
    subtitle: "Check latest crop prices",
    icon: "trending-up-outline",
    color: "#FFF2DF",
    route: "/market",
  },
  {
    title: "Expert Consultation",
    subtitle: "Connect with agriculture experts",
    icon: "people-outline",
    color: "#F0EAFE",
    route: "/expert",
  },
  {
    title: "Notifications",
    subtitle: "View your latest updates",
    icon: "notifications-outline",
    color: "#FFE9E8",
    route: "/notification",
  },
];

export default function ProfileScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content"/>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.container}
      >
        <View style={styles.header}>
          <View>
            <Text style={styles.headerTitle}>My Profile</Text>
            <Text style={styles.headerSubtitle}>
              Manage your KisanMitra account
            </Text>
          </View>

          <Pressable
            style={styles.notificationButton}
            onPress={() => router.push("/notification")}
          >
            <Ionicons
              name="notifications-outline"
              size={22}
              color="#263B30"
            />
          </Pressable>
        </View>

        <View style={styles.profileCard}>
          <View style={styles.profileTop}>
            <View style={styles.avatar}>
              <Ionicons name="person" size={38} color={GREEN} />
            </View>

            <View style={styles.profileInfo}>
              <Text style={styles.userName}>Welcome, Farmer</Text>
              <Text style={styles.userRole}>KisanMitra Member</Text>

              <View style={styles.memberBadge}>
                <Ionicons name="shield-checkmark" size={13} color={GREEN} />
                <Text style={styles.memberText}>Farmer Account</Text>
              </View>
            </View>

            <Pressable
              style={styles.editButton}
              onPress={() => router.push("/login")}
            >
              <Ionicons name="create-outline" size={19} color={GREEN} />
            </Pressable>
          </View>

          <View style={styles.profileDivider} />

          <View style={styles.profileStats}>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>My Farm</Text>
              <Text style={styles.statLabel}>Farm Details</Text>
            </View>

            <View style={styles.statDivider} />

            <View style={styles.statItem}>
              <Text style={styles.statNumber}>Explore</Text>
              <Text style={styles.statLabel}>Services</Text>
            </View>

            <View style={styles.statDivider} />

            <View style={styles.statItem}>
              <Text style={styles.statNumber}>Support</Text>
              <Text style={styles.statLabel}>Help Center</Text>
            </View>
          </View>
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>My Account</Text>
          <Text style={styles.sectionCaption}>Your farming workspace</Text>
        </View>

        <View style={styles.menuCard}>
          {menuItems.map((item, index) => (
            <Pressable
              key={item.title}
              style={({ pressed }) => [
                styles.menuItem,
                pressed && styles.pressed,
                index === menuItems.length - 1 && styles.lastMenuItem,
              ]}
              onPress={() => router.push(item.route as never)}
            >
              <View
                style={[
                  styles.menuIcon,
                  { backgroundColor: item.color },
                ]}
              >
                <Ionicons
                  name={item.icon as never}
                  size={22}
                  color="#294A38"
                />
              </View>

              <View style={styles.menuTextContainer}>
                <Text style={styles.menuTitle}>{item.title}</Text>
                <Text style={styles.menuSubtitle}>{item.subtitle}</Text>
              </View>

              <Ionicons
                name="chevron-forward"
                size={19}
                color="#9AA79F"
              />
            </Pressable>
          ))}
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Preferences</Text>
        </View>

        <View style={styles.menuCard}>
          <Pressable
            style={styles.menuItem}
            onPress={() => router.push("/explore")}
          >
            <View style={[styles.menuIcon, { backgroundColor: "#E8F3FF" }]}>
              <Ionicons name="settings-outline" size={22} color="#315D91" />
            </View>

            <View style={styles.menuTextContainer}>
              <Text style={styles.menuTitle}>App Preferences</Text>
              <Text style={styles.menuSubtitle}>
                Language and app settings
              </Text>
            </View>

            <Ionicons name="chevron-forward" size={19} color="#9AA79F" />
          </Pressable>

          <Pressable
            style={[styles.menuItem, styles.lastMenuItem]}
            onPress={() => router.push("/expert")}
          >
            <View style={[styles.menuIcon, { backgroundColor: "#FFF0E3" }]}>
              <Ionicons name="help-circle-outline" size={22} color="#C47A2C" />
            </View>

            <View style={styles.menuTextContainer}>
              <Text style={styles.menuTitle}>Help & Support</Text>
              <Text style={styles.menuSubtitle}>
                Get assistance from our team
              </Text>
            </View>

            <Ionicons name="chevron-forward" size={19} color="#9AA79F" />
          </Pressable>
        </View>

        <Pressable
          style={styles.loginButton}
          onPress={() => router.push("/login")}
        >
          <Ionicons name="log-in-outline" size={20} color="#FFFFFF" />
          <Text style={styles.loginButtonText}>Login / Create Account</Text>
        </Pressable>

        <Text style={styles.versionText}>KisanMitra • Version 1.0.0</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#F7FAF7",
  },
  container: {
    paddingHorizontal: 20,
    paddingTop: 14,
    paddingBottom: 35,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 22,
  },
  headerTitle: {
    fontSize: 27,
    fontWeight: "800",
    color: "#193A29",
  },
  headerSubtitle: {
    fontSize: 13,
    color: "#78877D",
    marginTop: 5,
  },
  notificationButton: {
    width: 45,
    height: 45,
    borderRadius: 15,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#E8EEE9",
  },
  profileCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 22,
    padding: 19,
    borderWidth: 1,
    borderColor: "#E8EFE9",
    elevation: 2,
    shadowColor: "#163A25",
    shadowOpacity: 0.05,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
  },
  profileTop: {
    flexDirection: "row",
    alignItems: "center",
  },
  avatar: {
    width: 68,
    height: 68,
    borderRadius: 22,
    backgroundColor: "#E5F5E9",
    alignItems: "center",
    justifyContent: "center",
  },
  profileInfo: {
    flex: 1,
    marginLeft: 14,
  },
  userName: {
    fontSize: 19,
    fontWeight: "800",
    color: "#1E3829",
  },
  userRole: {
    fontSize: 12,
    color: "#849188",
    marginTop: 4,
  },
  memberBadge: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    backgroundColor: "#EAF6ED",
    paddingHorizontal: 9,
    paddingVertical: 5,
    borderRadius: 20,
    marginTop: 8,
    gap: 5,
  },
  memberText: {
    color: GREEN,
    fontSize: 10,
    fontWeight: "700",
  },
  editButton: {
    width: 36,
    height: 36,
    borderRadius: 12,
    backgroundColor: "#EDF7EF",
    alignItems: "center",
    justifyContent: "center",
  },
  profileDivider: {
    height: 1,
    backgroundColor: "#EDF1ED",
    marginVertical: 18,
  },
  profileStats: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  statItem: {
    flex: 1,
    alignItems: "center",
  },
  statNumber: {
    fontSize: 13,
    fontWeight: "800",
    color: "#244B32",
  },
  statLabel: {
    fontSize: 10,
    color: "#8A978E",
    marginTop: 5,
  },
  statDivider: {
    width: 1,
    height: 30,
    backgroundColor: "#E9EEEA",
  },
  sectionHeader: {
    marginTop: 27,
    marginBottom: 13,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: "#203B2B",
  },
  sectionCaption: {
    fontSize: 12,
    color: "#8A978E",
    marginTop: 4,
  },
  menuCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 19,
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: "#E9EFEA",
  },
  menuItem: {
    minHeight: 78,
    flexDirection: "row",
    alignItems: "center",
    borderBottomWidth: 1,
    borderBottomColor: "#F0F3F0",
    gap: 12,
  },
  lastMenuItem: {
    borderBottomWidth: 0,
  },
  pressed: {
    opacity: 0.65,
  },
  menuIcon: {
    width: 43,
    height: 43,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  menuTextContainer: {
    flex: 1,
  },
  menuTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: "#294333",
  },
  menuSubtitle: {
    fontSize: 11,
    color: "#8A978E",
    marginTop: 4,
  },
  loginButton: {
    height: 54,
    borderRadius: 16,
    backgroundColor: GREEN,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 10,
    marginTop: 25,
  },
  loginButtonText: {
    fontSize: 14,
    fontWeight: "800",
    color: "#FFFFFF",
  },
  versionText: {
    textAlign: "center",
    color: "#A1ACA4",
    fontSize: 11,
    marginTop: 20,
  },
});
