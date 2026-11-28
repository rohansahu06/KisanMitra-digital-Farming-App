
import React from "react";
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Pressable,
  StatusBar,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";

const COLORS = {
  background: "#F7F9F5",
  surface: "#FFFFFF",
  primary: "#245C3A",
  secondary: "#EAF2E9",
  text: "#18271D",
  muted: "#78847A",
  border: "#E7ECE5",
};

const categories = [
  { title: "Crop Care", subtitle: "Manage crop health", icon: "leaf-outline", route: "/diagnosis" },
  { title: "Market Prices", subtitle: "Daily mandi rates", icon: "trending-up-outline", route: "/market" },
  { title: "Expert Advice", subtitle: "Talk to specialists", icon: "people-outline", route: "/expert" },
  { title: "Krishi Kendra", subtitle: "Farming essentials", icon: "storefront-outline", route: "/krishi-kendra" },
];

const guides = [
  {
    title: "Modern Irrigation Methods",
    category: "WATER MANAGEMENT",
    duration: "6 min read",
    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=900",
  },
  {
    title: "Improve Your Soil Quality",
    category: "SOIL HEALTH",
    duration: "5 min read",
    image: "https://images.unsplash.com/photo-1500651230702-0e2d8a49d4ad?w=900",
  },
];

export default function ExploreScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.header}>
          <View>
            <Text style={styles.eyebrow}>DISCOVER KISANMITRA</Text>
            <Text style={styles.heading}>Explore</Text>
            <Text style={styles.subheading}>
              Discover smarter ways to grow.
            </Text>
          </View>

          <Pressable
            style={styles.notificationButton}
            onPress={() => router.push("/notification")}
            accessibilityRole="button"
            accessibilityLabel="Notifications"
          >
            <Ionicons name="notifications-outline" size={23} color={COLORS.text} />
            <View style={styles.notificationDot} />
          </Pressable>
        </View>

        <Pressable
          style={styles.searchBar}
          onPress={() => router.push("/market")}
          accessibilityRole="button"
        >
          <Ionicons name="search-outline" size={21} color={COLORS.muted} />
          <Text style={styles.searchText}>Search crops, guides, products...</Text>
          <Ionicons name="options-outline" size={20} color={COLORS.primary} />
        </Pressable>

        <View style={styles.sectionHeader}>
          <View>
            <Text style={styles.sectionTitle}>Explore Services</Text>
            <Text style={styles.sectionSubtitle}>
              Everything you need for your farm
            </Text>
          </View>
        </View>

        <View style={styles.categoryGrid}>
          {categories.map((item) => (
            <Pressable
              key={item.title}
              style={({ pressed }) => [
                styles.categoryCard,
                pressed && styles.pressed,
              ]}
              onPress={() => router.push(item.route as any)}
              accessibilityRole="button"
              accessibilityLabel={`${item.title}. ${item.subtitle}`}
            >
              <View style={styles.categoryIcon}>
                <Ionicons
                  name={item.icon as any}
                  size={25}
                  color={COLORS.primary}
                />
              </View>
              <Text style={styles.categoryTitle}>{item.title}</Text>
              <Text style={styles.categorySubtitle}>{item.subtitle}</Text>
              <Ionicons
                name="arrow-forward"
                size={17}
                color={COLORS.primary}
                style={styles.categoryArrow}
              />
            </Pressable>
          ))}
        </View>

        <View style={styles.banner}>
          <View style={styles.bannerContent}>
            <Text style={styles.bannerLabel}>SMART FARMING</Text>
            <Text style={styles.bannerTitle}>
              Better decisions.{"\n"}Better harvests.
            </Text>
            <Text style={styles.bannerDescription}>
              Get expert guidance to make every season more productive.
            </Text>
            <Pressable
              style={styles.bannerButton}
              onPress={() => router.push("/explore")}
            >
              <Text style={styles.bannerButtonText}>Consult an Expert</Text>
              <Ionicons name="arrow-forward" size={16} color={COLORS.primary} />
            </Pressable>
          </View>
          <Ionicons
            name="leaf"
            size={105}
            color="#FFFFFF"
            style={styles.bannerDecoration}
          />
        </View>

        <View style={styles.sectionHeader}>
          <View>
            <Text style={styles.sectionTitle}>Farming Knowledge</Text>
            <Text style={styles.sectionSubtitle}>
              Learn techniques for better farming
            </Text>
          </View>
          <Pressable onPress={() => router.push("/dashboard")}>
            <Text style={styles.viewAll}>View all</Text>
          </Pressable>
        </View>

        {guides.map((guide) => (
          <Pressable
            key={guide.title}
            style={({ pressed }) => [
              styles.guideCard,
              pressed && styles.pressed,
            ]}
            onPress={() => router.push("/dashboard")}
          >
            <Image
              source={{ uri: guide.image }}
              style={styles.guideImage}
              contentFit="cover"
              transition={200}
            />
            <View style={styles.guideContent}>
              <Text style={styles.guideCategory}>{guide.category}</Text>
              <Text style={styles.guideTitle}>{guide.title}</Text>
              <View style={styles.guideFooter}>
                <Ionicons name="time-outline" size={14} color={COLORS.muted} />
                <Text style={styles.guideDuration}>{guide.duration}</Text>
                <Ionicons
                  name="arrow-forward-circle-outline"
                  size={22}
                  color={COLORS.primary}
                />
              </View>
            </View>
          </Pressable>
        ))}

        <View style={styles.footer}>
          <Ionicons name="leaf-outline" size={19} color={COLORS.primary} />
          <Text style={styles.footerText}>Growing together with KisanMitra</Text>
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
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 35,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 23,
  },
  eyebrow: {
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 1.7,
    color: COLORS.primary,
    marginBottom: 7,
  },
  heading: {
    fontSize: 30,
    fontWeight: "800",
    color: COLORS.text,
    letterSpacing: -0.8,
  },
  subheading: {
    fontSize: 14,
    color: COLORS.muted,
    marginTop: 5,
  },
  notificationButton: {
    height: 46,
    width: 46,
    borderRadius: 15,
    backgroundColor: COLORS.surface,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  notificationDot: {
    position: "absolute",
    top: 10,
    right: 11,
    height: 7,
    width: 7,
    borderRadius: 5,
    backgroundColor: "#E36D50",
  },
  searchBar: {
    height: 54,
    borderRadius: 15,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 15,
    gap: 11,
    marginBottom: 30,
  },
  searchText: {
    flex: 1,
    color: COLORS.muted,
    fontSize: 13,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 19,
    fontWeight: "800",
    color: COLORS.text,
    letterSpacing: -0.3,
  },
  sectionSubtitle: {
    fontSize: 12,
    color: COLORS.muted,
    marginTop: 5,
  },
  categoryGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    rowGap: 12,
    marginBottom: 29,
  },
  categoryCard: {
    width: "48.2%",
    minHeight: 151,
    backgroundColor: COLORS.surface,
    borderRadius: 17,
    padding: 15,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  categoryIcon: {
    width: 43,
    height: 43,
    borderRadius: 13,
    backgroundColor: COLORS.secondary,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 13,
  },
  categoryTitle: {
    fontSize: 14,
    fontWeight: "800",
    color: COLORS.text,
  },
  categorySubtitle: {
    fontSize: 11,
    color: COLORS.muted,
    marginTop: 5,
  },
  categoryArrow: {
    position: "absolute",
    right: 14,
    bottom: 15,
  },
  banner: {
    backgroundColor: COLORS.primary,
    borderRadius: 20,
    padding: 20,
    marginBottom: 30,
    minHeight: 205,
    overflow: "hidden",
    justifyContent: "center",
  },
  bannerContent: {
    width: "82%",
    zIndex: 1,
  },
  bannerLabel: {
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 1.5,
    color: "#C8E3C9",
    marginBottom: 10,
  },
  bannerTitle: {
    fontSize: 23,
    fontWeight: "800",
    lineHeight: 29,
    color: "#FFFFFF",
  },
  bannerDescription: {
    fontSize: 12,
    lineHeight: 18,
    color: "#D7E9D9",
    marginTop: 8,
    marginBottom: 15,
  },
  bannerButton: {
    backgroundColor: "#FFFFFF",
    alignSelf: "flex-start",
    paddingHorizontal: 13,
    paddingVertical: 10,
    borderRadius: 10,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  bannerButtonText: {
    fontSize: 11,
    fontWeight: "800",
    color: COLORS.primary,
  },
  bannerDecoration: {
    position: "absolute",
    right: -13,
    bottom: 17,
    opacity: 0.13,
    transform: [{ rotate: "-25deg" }],
  },
  viewAll: {
    fontSize: 12,
    fontWeight: "700",
    color: COLORS.primary,
  },
  guideCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 17,
    borderWidth: 1,
    borderColor: COLORS.border,
    overflow: "hidden",
    marginBottom: 13,
  },
  guideImage: {
    width: "100%",
    height: 145,
    backgroundColor: COLORS.secondary,
  },
  guideContent: {
    padding: 15,
  },
  guideCategory: {
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 1.2,
    color: COLORS.primary,
  },
  guideTitle: {
    fontSize: 16,
    fontWeight: "800",
    color: COLORS.text,
    marginTop: 7,
  },
  guideFooter: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
    marginTop: 13,
  },
  guideDuration: {
    flex: 1,
    fontSize: 11,
    color: COLORS.muted,
  },
  footer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingTop: 18,
  },
  footerText: {
    fontSize: 11,
    color: COLORS.muted,
    fontWeight: "600",
  },
  pressed: {
    opacity: 0.8,
  },
});
