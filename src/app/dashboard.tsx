
import React from "react";
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Pressable,
  StatusBar,
  Image,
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
  orange: "#E99A48",
  blue: "#528CB8",
};

const crops = [
  {
    id: "1",
    name: "Rice",
    variety: "Swarna",
    area: "2.5 Acres",
    progress: "75%",
    status: "Growing Well",
    image:
      "https://images.unsplash.com/photo-1536304993881-ff6e9eefa2a6?w=600",
    color: "#EAF2E9",
  },
  {
    id: "2",
    name: "Wheat",
    variety: "HD 2967",
    area: "1.5 Acres",
    progress: "55%",
    status: "Growing",
    image:
      "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=600",
    color: "#FFF3E4",
  },
  {
    id: "3",
    name: "Maize",
    variety: "Hybrid Maize",
    area: "1 Acre",
    progress: "40%",
    status: "Developing",
    image:
      "https://images.unsplash.com/photo-1551754655-cd27e38d2076?w=600",
    color: "#FDF3DF",
  },
  {
    id: "4",
    name: "Mustard",
    variety: "Pusa Bold",
    area: "0.8 Acres",
    progress: "65%",
    status: "Growing Well",
    image:
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=600",
    color: "#F5F0DF",
  },
];

const statistics = [
  {
    label: "Total Land",
    value: "5.8",
    unit: "Acres",
    icon: "map-outline",
    color: COLORS.primary,
    background: "#EAF2E9",
  },
  {
    label: "Active Crops",
    value: "04",
    unit: "Crops",
    icon: "leaf-outline",
    color: COLORS.orange,
    background: "#FFF3E4",
  },
  {
    label: "Farm Health",
    value: "Good",
    unit: "Overall",
    icon: "heart-outline",
    color: COLORS.blue,
    background: "#EAF3FA",
  },
  {
    label: "Activities",
    value: "12",
    unit: "This month",
    icon: "calendar-outline",
    color: "#9270B5",
    background: "#F2ECF8",
  },
];

export default function DashboardScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.container}
      >
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.eyebrow}>YOUR FARM AT A GLANCE</Text>
            <Text style={styles.heading}>Farm Dashboard</Text>
            <Text style={styles.subtitle}>
              Monitor your farm and crops in one place.
            </Text>
          </View>

          <Pressable
            style={styles.profileButton}
            onPress={() => router.push("/profile")}
            accessibilityLabel="Open profile"
          >
            <Ionicons
              name="person-circle-outline"
              size={28}
              color={COLORS.primary}
            />
          </Pressable>
        </View>

        {/* Farm Overview */}
        <View style={styles.overviewCard}>
          <View style={styles.overviewTop}>
            <View>
              <Text style={styles.overviewLabel}>TOTAL FARM AREA</Text>
              <View style={styles.areaRow}>
                <Text style={styles.areaValue}>5.8</Text>
                <Text style={styles.areaUnit}>Acres</Text>
              </View>
              <Text style={styles.overviewDescription}>
                Your agricultural land overview
              </Text>
            </View>

            <View style={styles.overviewIcon}>
              <Ionicons name="leaf" size={29} color="#FFFFFF" />
            </View>
          </View>

          <View style={styles.overviewDivider} />

          <View style={styles.overviewBottom}>
            <View>
              <Text style={styles.overviewSmallLabel}>Active crops</Text>
              <Text style={styles.overviewSmallValue}>04</Text>
            </View>
            <View>
              <Text style={styles.overviewSmallLabel}>Farm sections</Text>
              <Text style={styles.overviewSmallValue}>04</Text>
            </View>
            <Pressable
              style={styles.manageButton}
              onPress={() => router.push("/profile")}
            >
              <Text style={styles.manageText}>Manage Farm</Text>
              <Ionicons name="arrow-forward" size={14} color="#FFFFFF" />
            </Pressable>
          </View>
        </View>

        {/* Statistics */}
        <View style={styles.sectionHeader}>
          <View>
            <Text style={styles.sectionTitle}>Farm Statistics</Text>
            <Text style={styles.sectionSubtitle}>
              A quick overview of your farm
            </Text>
          </View>
        </View>

        <View style={styles.statsGrid}>
          {statistics.map((item) => (
            <View key={item.label} style={styles.statCard}>
              <View
                style={[
                  styles.statIcon,
                  { backgroundColor: item.background },
                ]}
              >
                <Ionicons
                  name={item.icon as any}
                  size={22}
                  color={item.color}
                />
              </View>

              <Text style={styles.statLabel}>{item.label}</Text>

              <View style={styles.statValueRow}>
                <Text style={styles.statValue}>{item.value}</Text>
                <Text style={styles.statUnit}>{item.unit}</Text>
              </View>
            </View>
          ))}
        </View>

        {/* Crop Monitoring */}
        <View style={styles.sectionHeader}>
          <View>
            <Text style={styles.sectionTitle}>My Crops</Text>
            <Text style={styles.sectionSubtitle}>
              Monitor your crop growth
            </Text>
          </View>

          <Pressable onPress={() => router.push("/explore")}>
            <Text style={styles.viewAll}>View all</Text>
          </Pressable>
        </View>

        <View style={styles.cropList}>
          {crops.map((crop) => (
            <View key={crop.id} style={styles.cropCard}>
              <Image
                source={{ uri: crop.image }}
                style={styles.cropImage}
                resizeMode="cover"
              />

              <View style={styles.cropDetails}>
                <View style={styles.cropTitleRow}>
                  <Text style={styles.cropName}>{crop.name}</Text>
                  <View
                    style={[
                      styles.statusBadge,
                      { backgroundColor: crop.color },
                    ]}
                  >
                    <Text style={styles.statusText}>{crop.status}</Text>
                  </View>
                </View>

                <Text style={styles.cropVariety}>{crop.variety}</Text>

                <View style={styles.cropMeta}>
                  <Ionicons
                    name="resize-outline"
                    size={14}
                    color={COLORS.muted}
                  />
                  <Text style={styles.cropArea}>{crop.area}</Text>
                </View>

                <View style={styles.progressHeader}>
                  <Text style={styles.progressLabel}>Growth progress</Text>
                  <Text style={styles.progressValue}>{crop.progress}</Text>
                </View>

                <View style={styles.progressTrack}>
                  <View
                    style={[
                      styles.progressFill,
                      { width: crop.progress as any },
                    ]}
                  />
                </View>
              </View>
            </View>
          ))}
        </View>

        {/* Quick Actions */}
        <View style={styles.sectionHeader}>
          <View>
            <Text style={styles.sectionTitle}>Farm Management</Text>
            <Text style={styles.sectionSubtitle}>
              Useful tools for daily farming
            </Text>
          </View>
        </View>

        <View style={styles.toolsGrid}>
          <Pressable
            style={styles.toolCard}
            onPress={() => router.push("/diagnosis")}
          >
            <View style={styles.toolIcon}>
              <Ionicons
                name="scan-outline"
                size={24}
                color={COLORS.primary}
              />
            </View>
            <Text style={styles.toolTitle}>Crop Diagnosis</Text>
            <Text style={styles.toolSubtitle}>Check crop problems</Text>
          </Pressable>

          <Pressable
            style={styles.toolCard}
            onPress={() => router.push("/market")}
          >
            <View style={[styles.toolIcon, { backgroundColor: "#FFF3E4" }]}>
              <Ionicons
                name="trending-up-outline"
                size={24}
                color={COLORS.orange}
              />
            </View>
            <Text style={styles.toolTitle}>Market Prices</Text>
            <Text style={styles.toolSubtitle}>Check mandi rates</Text>
          </Pressable>

          <Pressable
            style={styles.toolCard}
            onPress={() => router.push("/expert")}
          >
            <View style={[styles.toolIcon, { backgroundColor: "#EAF3FA" }]}>
              <Ionicons
                name="people-outline"
                size={24}
                color={COLORS.blue}
              />
            </View>
            <Text style={styles.toolTitle}>Expert Advice</Text>
            <Text style={styles.toolSubtitle}>Get farming guidance</Text>
          </Pressable>

          <Pressable
            style={styles.toolCard}
            onPress={() => router.push("/krishi-kendra")}
          >
            <View style={[styles.toolIcon, { backgroundColor: "#F2ECF8" }]}>
              <Ionicons
                name="storefront-outline"
                size={24}
                color="#9270B5"
              />
            </View>
            <Text style={styles.toolTitle}>Krishi Kendra</Text>
            <Text style={styles.toolSubtitle}>Farming essentials</Text>
          </Pressable>
        </View>

        {/* Information Note */}
        <View style={styles.noteCard}>
          <Ionicons
            name="information-circle-outline"
            size={21}
            color={COLORS.primary}
          />
          <Text style={styles.noteText}>
            Dashboard figures and crop progress are illustrative sample data.
            Connect your farm records to display actual information.
          </Text>
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <Ionicons name="leaf-outline" size={17} color={COLORS.primary} />
          <Text style={styles.footerText}>
            Growing better farms, together.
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

  container: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 35,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 23,
  },

  eyebrow: {
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 1.4,
    color: COLORS.primary,
    marginBottom: 7,
  },

  heading: {
    fontSize: 25,
    fontWeight: "800",
    color: COLORS.text,
  },

  subtitle: {
    fontSize: 11,
    color: COLORS.muted,
    marginTop: 5,
  },

  profileButton: {
    width: 46,
    height: 46,
    borderRadius: 15,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: "center",
    justifyContent: "center",
  },

  overviewCard: {
    backgroundColor: COLORS.primary,
    borderRadius: 20,
    padding: 20,
    marginBottom: 28,
  },

  overviewTop: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  overviewLabel: {
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 1.2,
    color: "#D5E8D9",
  },

  areaRow: {
    flexDirection: "row",
    alignItems: "baseline",
    gap: 7,
    marginTop: 5,
  },

  areaValue: {
    fontSize: 37,
    fontWeight: "800",
    color: "#FFFFFF",
  },

  areaUnit: {
    fontSize: 13,
    color: "#E1EEE3",
    fontWeight: "600",
  },

  overviewDescription: {
    fontSize: 10,
    color: "#D5E8D9",
    marginTop: 3,
  },

  overviewIcon: {
    width: 58,
    height: 58,
    borderRadius: 18,
    backgroundColor: "rgba(255,255,255,0.15)",
    alignItems: "center",
    justifyContent: "center",
  },

  overviewDivider: {
    height: 1,
    backgroundColor: "rgba(255,255,255,0.22)",
    marginVertical: 17,
  },

  overviewBottom: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  overviewSmallLabel: {
    fontSize: 9,
    color: "#D5E8D9",
  },

  overviewSmallValue: {
    fontSize: 18,
    fontWeight: "800",
    color: "#FFFFFF",
    marginTop: 4,
  },

  manageButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
    backgroundColor: "rgba(255,255,255,0.17)",
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },

  manageText: {
    fontSize: 10,
    color: "#FFFFFF",
    fontWeight: "700",
  },

  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 14,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: COLORS.text,
  },

  sectionSubtitle: {
    fontSize: 10,
    color: COLORS.muted,
    marginTop: 5,
  },

  statsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    rowGap: 12,
    marginBottom: 29,
  },

  statCard: {
    width: "48.2%",
    backgroundColor: COLORS.white,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 14,
    minHeight: 123,
  },

  statIcon: {
    width: 38,
    height: 38,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 10,
  },

  statLabel: {
    fontSize: 10,
    color: COLORS.muted,
    fontWeight: "600",
  },

  statValueRow: {
    flexDirection: "row",
    alignItems: "baseline",
    gap: 6,
    marginTop: 4,
  },

  statValue: {
    fontSize: 19,
    fontWeight: "800",
    color: COLORS.text,
  },

  statUnit: {
    fontSize: 9,
    color: COLORS.muted,
  },

  viewAll: {
    fontSize: 11,
    fontWeight: "800",
    color: COLORS.primary,
  },

  cropList: {
    gap: 12,
    marginBottom: 29,
  },

  cropCard: {
    flexDirection: "row",
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 16,
    padding: 11,
    gap: 13,
  },

  cropImage: {
    width: 105,
    height: 116,
    borderRadius: 12,
    backgroundColor: COLORS.lightGreen,
  },

  cropDetails: {
    flex: 1,
    justifyContent: "center",
  },

  cropTitleRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 5,
  },

  cropName: {
    fontSize: 14,
    fontWeight: "800",
    color: COLORS.text,
  },

  statusBadge: {
    paddingHorizontal: 7,
    paddingVertical: 4,
    borderRadius: 7,
  },

  statusText: {
    fontSize: 8,
    fontWeight: "700",
    color: COLORS.primary,
  },

  cropVariety: {
    fontSize: 10,
    color: COLORS.muted,
    marginTop: 4,
  },

  cropMeta: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    marginTop: 8,
  },

  cropArea: {
    fontSize: 9,
    color: COLORS.muted,
  },

  progressHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 10,
    marginBottom: 5,
  },

  progressLabel: {
    fontSize: 9,
    color: COLORS.muted,
  },

  progressValue: {
    fontSize: 9,
    fontWeight: "800",
    color: COLORS.primary,
  },

  progressTrack: {
    height: 5,
    borderRadius: 5,
    backgroundColor: "#E9EEE8",
    overflow: "hidden",
  },

  progressFill: {
    height: "100%",
    borderRadius: 5,
    backgroundColor: COLORS.primary,
  },

  toolsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    rowGap: 12,
    marginBottom: 22,
  },

  toolCard: {
    width: "48.2%",
    backgroundColor: COLORS.white,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 14,
    minHeight: 126,
  },

  toolIcon: {
    width: 42,
    height: 42,
    borderRadius: 13,
    backgroundColor: COLORS.lightGreen,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 11,
  },

  toolTitle: {
    fontSize: 12,
    fontWeight: "800",
    color: COLORS.text,
  },

  toolSubtitle: {
    fontSize: 9,
    color: COLORS.muted,
    marginTop: 5,
  },

  noteCard: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 9,
    padding: 13,
    borderRadius: 13,
    backgroundColor: COLORS.lightGreen,
  },

  noteText: {
    flex: 1,
    fontSize: 10,
    lineHeight: 16,
    color: COLORS.primary,
  },

  footer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 7,
    paddingTop: 22,
  },

  footerText: {
    fontSize: 10,
    fontWeight: "600",
    color: COLORS.muted,
  },
});
