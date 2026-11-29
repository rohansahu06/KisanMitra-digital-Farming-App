
import React from "react";
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Pressable,
  StatusBar,
  ImageBackground,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";

const COLORS = {
  background: "#F7F9F5",
  white: "#FFFFFF",
  primary: "#245C3A",
  lightGreen: "#EAF2E9",
  text: "#18271D",
  muted: "#78847A",
  border: "#E7ECE5",
};

const quickActions = [
  {
    title: "Crop Diagnosis",
    subtitle: "Identify crop problems",
    icon: "scan-outline",
    route: "/diagnosis",
  },
  {
    title: "Voice Assistant",
    subtitle: "Talk in your own language",
    icon: "mic-outline",
    route: "/Voice_assistant",
  },
  {
    title: "Expert Advice",
    subtitle: "Connect with experts",
    icon: "people-outline",
    route: "/expert",
  },
  {
    title: "Krishi Kendra",
    subtitle: "Farming essentials",
    icon: "storefront-outline",
    route: "/krishi-kendra",
  },
];

const FARMER_IMAGE =
  "https://images.pexels.com/photos/32954656/pexels-photo-32954656.jpeg?cs=srgb&dl=pexels-hson-32954656.jpg&fm=jpg";

export default function HomeScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>WELCOME TO KISANMITRA</Text>
            <Text style={styles.heading}>Namaste, Farmer</Text>
            <Text style={styles.subtitle}>
              Your farming journey starts here.
            </Text>
          </View>

          <View style={styles.headerActions}>
            <Pressable
              style={styles.notificationButton}
              onPress={() => router.push("/notification")}
              accessibilityRole="button"
              accessibilityLabel="Notifications"
            >
              <Ionicons
                name="notifications-outline"
                size={23}
                color={COLORS.text}
              />
              <View style={styles.notificationDot} />
            </Pressable>

            <Pressable
              style={styles.profileButton}
              onPress={() => router.push("/profile")}
              accessibilityRole="button"
              accessibilityLabel="Login or profile"
            >
              <Ionicons
                name="person-circle-outline"
                size={27}
                color={COLORS.primary}
              />
            </Pressable>
          </View>
        </View>

        {/* Search */}
        <Pressable
          style={styles.searchBar}
          onPress={() => router.push("/explore")}
          accessibilityRole="button"
        >
          <Ionicons name="search-outline" size={21} color={COLORS.muted} />
          <Text style={styles.searchText}>
            Search crops, products and services
          </Text>
          <Ionicons name="options-outline" size={20} color={COLORS.primary} />
        </Pressable>

        {/* Farmer Hero Banner */}
        <ImageBackground
          source={{ uri: FARMER_IMAGE }}
          style={styles.heroCard}
          imageStyle={styles.heroImage}
          resizeMode="cover"
        >
          <View style={styles.heroOverlay}>
            <View style={styles.heroContent}>
              <View style={styles.heroTag}>
                <Ionicons name="leaf" size={13} color="#FFFFFF" />
                <Text style={styles.heroLabel}>SMART AGRICULTURE</Text>
              </View>

              <Text style={styles.heroTitle}>
                Empowering{"\n"}Every Farmer.
              </Text>

              <Text style={styles.heroDescription}>
                Better farming knowledge, smarter decisions and a stronger
                harvest.
              </Text>

              <Pressable
                style={styles.heroButton}
                onPress={() => router.push("/explore")}
              >
                <Text style={styles.heroButtonText}>Explore Services</Text>
                <Ionicons
                  name="arrow-forward"
                  size={17}
                  color={COLORS.primary}
                />
              </Pressable>
            </View>
          </View>
        </ImageBackground>

        {/* Services */}
        <View style={styles.sectionHeader}>
          <View>
            <Text style={styles.sectionTitle}>Quick Services</Text>
            <Text style={styles.sectionSubtitle}>
              Essential tools for your farm
            </Text>
          </View>

          <Pressable onPress={() => router.push("/explore")}>
            <Text style={styles.viewAll}>View all</Text>
          </Pressable>
        </View>

        <View style={styles.actionGrid}>
          {quickActions.map((item) => (
            <Pressable
              key={item.title}
              style={({ pressed }) => [
                styles.actionCard,
                pressed && styles.pressed,
              ]}
              onPress={() => router.push(item.route as any)}
              accessibilityRole="button"
              accessibilityLabel={item.title}
            >
              <View style={styles.actionIcon}>
                <Ionicons
                  name={item.icon as any}
                  size={24}
                  color={COLORS.primary}
                />
              </View>

              <Text style={styles.actionTitle}>{item.title}</Text>
              <Text style={styles.actionSubtitle}>{item.subtitle}</Text>

              <Ionicons
                name="arrow-forward"
                size={16}
                color={COLORS.primary}
                style={styles.actionArrow}
              />
            </Pressable>
          ))}
        </View>

        {/* Farming Knowledge */}
        <View style={styles.sectionHeader}>
          <View>
            <Text style={styles.sectionTitle}>Farming Insights</Text>
            <Text style={styles.sectionSubtitle}>
              Knowledge that helps your farm grow
            </Text>
          </View>
        </View>

        <Pressable
          style={styles.insightCard}
          onPress={() => router.push("/explore")}
        >
          <View style={styles.insightIcon}>
            <Ionicons
              name="book-outline"
              size={27}
              color={COLORS.primary}
            />
          </View>

          <View style={styles.insightContent}>
            <Text style={styles.insightLabel}>FARMING KNOWLEDGE</Text>
            <Text style={styles.insightTitle}>
              Discover smarter farming techniques
            </Text>
            <Text style={styles.insightDescription}>
              Explore practical agricultural information and useful guidance.
            </Text>

            <View style={styles.insightLink}>
              <Text style={styles.insightLinkText}>Explore knowledge</Text>
              <Ionicons
                name="arrow-forward"
                size={15}
                color={COLORS.primary}
              />
            </View>
          </View>
        </Pressable>

        {/* Footer */}
        <View style={styles.bottomNote}>
          <Ionicons name="leaf-outline" size={19} color={COLORS.primary} />
          <Text style={styles.bottomNoteText}>
            Empowering farmers through technology
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  content: {
    paddingHorizontal: 20,
    paddingTop: 15,
    paddingBottom: 35,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 22,
  },

  greeting: {
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 1.5,
    color: COLORS.primary,
    marginBottom: 7,
  },

  heading: {
    fontSize: 25,
    fontWeight: "800",
    color: COLORS.text,
  },

  subtitle: {
    fontSize: 12,
    color: COLORS.muted,
    marginTop: 5,
  },

  headerActions: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },

  notificationButton: {
    width: 45,
    height: 45,
    borderRadius: 14,
    backgroundColor: COLORS.white,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  profileButton: {
    width: 45,
    height: 45,
    borderRadius: 14,
    backgroundColor: COLORS.white,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  notificationDot: {
    position: "absolute",
    width: 7,
    height: 7,
    borderRadius: 5,
    backgroundColor: "#E36D50",
    top: 9,
    right: 10,
  },

  searchBar: {
    height: 52,
    backgroundColor: COLORS.white,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: 14,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 22,
  },

  searchText: {
    flex: 1,
    fontSize: 12,
    color: COLORS.muted,
  },

  heroCard: {
    height: 265,
    width: "100%",
    borderRadius: 20,
    overflow: "hidden",
    marginBottom: 29,
    backgroundColor: COLORS.primary,
    justifyContent: "center",
  },

  heroImage: {
    borderRadius: 20,
  },

  heroOverlay: {
    flex: 1,
    justifyContent: "center",
    padding: 21,
    backgroundColor: "rgba(10, 31, 17, 0.56)",
  },

  heroContent: {
    maxWidth: 310,
  },

  heroTag: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
    marginBottom: 13,
  },

  heroLabel: {
    fontSize: 9,
    letterSpacing: 1.5,
    fontWeight: "800",
    color: "#FFFFFF",
  },

  heroTitle: {
    fontSize: 31,
    lineHeight: 37,
    fontWeight: "800",
    color: COLORS.white,
  },

  heroDescription: {
    fontSize: 12,
    lineHeight: 19,
    color: "#F0F5EF",
    marginTop: 10,
    maxWidth: 270,
  },

  heroButton: {
    backgroundColor: COLORS.white,
    borderRadius: 10,
    paddingHorizontal: 15,
    paddingVertical: 12,
    alignSelf: "flex-start",
    flexDirection: "row",
    alignItems: "center",
    gap: 9,
    marginTop: 18,
  },

  heroButtonText: {
    fontSize: 11,
    fontWeight: "800",
    color: COLORS.primary,
  },

  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 15,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: COLORS.text,
  },

  sectionSubtitle: {
    fontSize: 11,
    color: COLORS.muted,
    marginTop: 5,
  },

  viewAll: {
    fontSize: 12,
    fontWeight: "700",
    color: COLORS.primary,
  },

  actionGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    rowGap: 12,
    marginBottom: 29,
  },

  actionCard: {
    width: "48.2%",
    minHeight: 132,
    padding: 14,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 16,
  },

  actionIcon: {
    height: 43,
    width: 43,
    borderRadius: 13,
    backgroundColor: COLORS.lightGreen,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
  },

  actionTitle: {
    fontSize: 12,
    fontWeight: "800",
    color: COLORS.text,
  },

  actionSubtitle: {
    fontSize: 10,
    color: COLORS.muted,
    marginTop: 5,
  },

  actionArrow: {
    position: "absolute",
    right: 13,
    bottom: 14,
  },

  insightCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.white,
    borderRadius: 17,
    padding: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  insightIcon: {
    width: 52,
    height: 52,
    borderRadius: 15,
    backgroundColor: COLORS.lightGreen,
    alignItems: "center",
    justifyContent: "center",
  },

  insightContent: {
    flex: 1,
    marginLeft: 14,
  },

  insightLabel: {
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 1.1,
    color: COLORS.primary,
  },

  insightTitle: {
    fontSize: 14,
    fontWeight: "800",
    color: COLORS.text,
    marginTop: 6,
  },

  insightDescription: {
    fontSize: 10,
    lineHeight: 16,
    color: COLORS.muted,
    marginTop: 5,
  },

  insightLink: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
    marginTop: 10,
  },

  insightLinkText: {
    fontSize: 11,
    fontWeight: "700",
    color: COLORS.primary,
  },

  bottomNote: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingTop: 22,
  },

  bottomNoteText: {
    fontSize: 11,
    fontWeight: "600",
    color: COLORS.muted,
  },

  pressed: {
    opacity: 0.8,
  },
});
