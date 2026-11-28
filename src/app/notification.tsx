
import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Pressable,
  StatusBar,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";

const COLORS = {
  background: "#F8FAF7",
  white: "#FFFFFF",
  primary: "#267A48",
  text: "#203329",
  muted: "#78877E",
  border: "#E9EFEA",
  greenBg: "#E5F5E9",
  blueBg: "#E8F2FF",
  orangeBg: "#FFF1E5",
  purpleBg: "#F1ECFF",
};

const initialNotifications = [
  {
    id: "1",
    title: "Welcome to KisanMitra",
    description: "Explore farming services, market information and agricultural guidance.",
    time: "Welcome",
    icon: "leaf-outline",
    color: "#267A48",
    bg: COLORS.greenBg,
    read: false,
  },
  {
    id: "2",
    title: "Crop Health Reminder",
    description: "Regularly inspect your crops for visible changes and signs of stress.",
    time: "Farm care",
    icon: "scan-outline",
    color: "#2874C8",
    bg: COLORS.blueBg,
    read: false,
  },
  {
    id: "3",
    title: "Market Awareness",
    description: "Compare available market information before making selling decisions.",
    time: "Market tips",
    icon: "trending-up-outline",
    color: "#D97732",
    bg: COLORS.orangeBg,
    read: true,
  },
  {
    id: "4",
    title: "Farming Knowledge",
    description: "Explore practical information about soil, irrigation and crop management.",
    time: "Learning",
    icon: "book-outline",
    color: "#7656C8",
    bg: COLORS.purpleBg,
    read: true,
  },
];

export default function NotificationScreen() {
  const router = useRouter();
  const [notifications, setNotifications] = useState(initialNotifications);

  const unreadCount = notifications.filter((item) => !item.read).length;

  const markAllRead = () => {
    setNotifications((previous) =>
      previous.map((item) => ({ ...item, read: true }))
    );
  };

  const markRead = (id: string) => {
    setNotifications((previous) =>
      previous.map((item) =>
        item.id === id ? { ...item, read: true } : item
      )
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.container}
      >
        <View style={styles.header}>
          <Pressable style={styles.backButton} onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={21} color={COLORS.text} />
          </Pressable>

          <View style={styles.headerText}>
            <Text style={styles.headerTitle}>Notifications</Text>
            <Text style={styles.headerSubtitle}>
              Updates and farming reminders
            </Text>
          </View>

          <View style={styles.notificationIcon}>
            <Ionicons name="notifications-outline" size={22} color={COLORS.primary} />
          </View>
        </View>

        <View style={styles.summaryCard}>
          <View style={styles.summaryIcon}>
            <Ionicons name="notifications" size={25} color={COLORS.primary} />
          </View>

          <View style={styles.summaryContent}>
            <Text style={styles.summaryTitle}>Your Updates</Text>
            <Text style={styles.summarySubtitle}>
              Stay informed with useful farming information.
            </Text>
          </View>

          <View style={styles.countBadge}>
            <Text style={styles.countText}>{unreadCount}</Text>
            <Text style={styles.countLabel}>Unread</Text>
          </View>
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Recent Notifications</Text>

          <Pressable onPress={markAllRead}>
            <Text style={styles.markAll}>Mark all read</Text>
          </Pressable>
        </View>

        {notifications.map((item) => (
          <Pressable
            key={item.id}
            onPress={() => markRead(item.id)}
            style={[
              styles.notificationCard,
              !item.read && styles.unreadCard,
            ]}
          >
            <View style={[styles.itemIcon, { backgroundColor: item.bg }]}>
              <Ionicons
                name={item.icon as any}
                size={22}
                color={item.color}
              />
            </View>

            <View style={styles.itemContent}>
              <View style={styles.itemHeading}>
                <Text style={styles.itemTitle}>{item.title}</Text>
                {!item.read && <View style={styles.unreadDot} />}
              </View>

              <Text style={styles.itemDescription}>
                {item.description}
              </Text>

              <Text style={styles.itemTime}>{item.time}</Text>
            </View>
          </Pressable>
        ))}

        {notifications.length === 0 && (
          <View style={styles.emptyState}>
            <Ionicons name="notifications-off-outline" size={40} color={COLORS.muted} />
            <Text style={styles.emptyTitle}>No notifications</Text>
            <Text style={styles.emptyDescription}>
              Your updates will appear here.
            </Text>
          </View>
        )}

        <View style={styles.footer}>
          <Ionicons name="shield-checkmark-outline" size={16} color={COLORS.primary} />
          <Text style={styles.footerText}>
            You're all caught up with your farming updates.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: COLORS.background },
  container: { paddingHorizontal: 20, paddingTop: 14, paddingBottom: 35 },
  header: { flexDirection: "row", alignItems: "center", marginBottom: 23 },
  backButton: { width: 43, height: 43, borderRadius: 14, backgroundColor: COLORS.white, borderWidth: 1, borderColor: COLORS.border, alignItems: "center", justifyContent: "center" },
  headerText: { flex: 1, marginLeft: 13 },
  headerTitle: { fontSize: 19, fontWeight: "900", color: COLORS.text },
  headerSubtitle: { fontSize: 11, color: COLORS.muted, marginTop: 4 },
  notificationIcon: { width: 43, height: 43, borderRadius: 14, backgroundColor: COLORS.greenBg, justifyContent: "center", alignItems: "center" },

  summaryCard: { flexDirection: "row", alignItems: "center", backgroundColor: "#E5F4E8", borderRadius: 19, padding: 16, marginBottom: 27 },
  summaryIcon: { width: 47, height: 47, borderRadius: 15, backgroundColor: "#FFFFFF", alignItems: "center", justifyContent: "center" },
  summaryContent: { flex: 1, marginLeft: 12 },
  summaryTitle: { fontSize: 14, fontWeight: "900", color: "#1C492D" },
  summarySubtitle: { fontSize: 10, lineHeight: 15, color: "#597461", marginTop: 5 },
  countBadge: { alignItems: "center", backgroundColor: "#FFFFFF", paddingHorizontal: 12, paddingVertical: 8, borderRadius: 12 },
  countText: { fontSize: 17, fontWeight: "900", color: COLORS.primary },
  countLabel: { fontSize: 8, color: COLORS.muted, fontWeight: "700" },

  sectionHeader: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 14 },
  sectionTitle: { fontSize: 16, fontWeight: "900", color: COLORS.text },
  markAll: { fontSize: 10, fontWeight: "800", color: COLORS.primary },

  notificationCard: { flexDirection: "row", backgroundColor: COLORS.white, borderWidth: 1, borderColor: COLORS.border, borderRadius: 16, padding: 14, marginBottom: 11 },
  unreadCard: { borderColor: "#C9E3D0", backgroundColor: "#FEFFFE" },
  itemIcon: { width: 45, height: 45, borderRadius: 14, alignItems: "center", justifyContent: "center" },
  itemContent: { flex: 1, marginLeft: 12 },
  itemHeading: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  itemTitle: { fontSize: 12, fontWeight: "900", color: COLORS.text, flex: 1 },
  unreadDot: { width: 8, height: 8, borderRadius: 5, backgroundColor: COLORS.primary, marginLeft: 7 },
  itemDescription: { fontSize: 10, lineHeight: 16, color: COLORS.muted, marginTop: 6 },
  itemTime: { fontSize: 9, fontWeight: "700", color: COLORS.primary, marginTop: 9 },

  emptyState: { backgroundColor: COLORS.white, borderRadius: 18, padding: 30, alignItems: "center" },
  emptyTitle: { fontSize: 14, fontWeight: "800", color: COLORS.text, marginTop: 12 },
  emptyDescription: { fontSize: 10, color: COLORS.muted, marginTop: 5 },

  footer: { flexDirection: "row", justifyContent: "center", alignItems: "center", gap: 8, marginTop: 25 },
  footerText: { fontSize: 10, color: COLORS.muted },
});
