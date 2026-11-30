
import React from "react";
import {
  View,
  Text,
  ScrollView,
  Pressable,
  Image,
  StyleSheet,
  StatusBar,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useFonts } from "expo-font";

type IconName = React.ComponentProps<typeof Ionicons>["name"];

type AppRoute =
  | "/notification"
  | "/explore"
  | "/diagnosis"
  | "/krishi-kendra"
  | "/expert"
  | "/market";

const COLORS = {
  primary: "#245C3A",
  dark: "#183D2A",
  green: "#4F8A58",
  lightGreen: "#EAF3E9",
  background: "#F7F9F5",
  white: "#FFFFFF",
  text: "#26372C",
  muted: "#849087",
  border: "#E8EDE6",
  orange: "#E99A45",
  blue: "#5688B8",
  purple: "#8B75B7",
};

const crops = [
  {
    name: "Paddy",
    variety: "Swarna",
    stage: "Growing stage",
    progress: 72,
    color: COLORS.green,
    image:
      "https://images.pexels.com/photos/1595104/pexels-photo-1595104.jpeg",
  },
  {
    name: "Wheat",
    variety: "HD-2967",
    stage: "Vegetative stage",
    progress: 48,
    color: COLORS.orange,
    image:
      "https://images.pexels.com/photos/157339/pexels-photo-157339.jpeg",
  },
];

const marketPrices = [
  { name: "Rice", price: "₹2,320", change: "+2.4%", positive: true },
  { name: "Wheat", price: "₹2,425", change: "+1.8%", positive: true },
  { name: "Maize", price: "₹2,090", change: "-0.6%", positive: false },
];

const activities: {
  title: string;
  subtitle: string;
  time: string;
  icon: IconName;
  color: string;
  background: string;
}[] = [
  {
    title: "Check crop health",
    subtitle: "Inspect your paddy field",
    time: "Today",
    icon: "leaf-outline",
    color: COLORS.green,
    background: COLORS.lightGreen,
  },
  {
    title: "Fertilizer application",
    subtitle: "Review your crop schedule",
    time: "Tomorrow",
    icon: "flask-outline",
    color: COLORS.orange,
    background: "#FFF2E2",
  },
  {
    title: "Market price update",
    subtitle: "Review latest market rates",
    time: "This week",
    icon: "trending-up-outline",
    color: COLORS.blue,
    background: "#EAF2FA",
  },
];

export default function DashboardScreen() {
  const router = useRouter();

  // Load Ionicons font before rendering the dashboard.
  const [fontsLoaded, fontError] = useFonts({
    ...Ionicons.font,
  });

  if (!fontsLoaded) {
    if (fontError) {
      console.error("Ionicons font loading failed:", fontError);
    }

    return <View style={styles.screen} />;
  }

  const navigate = (route: AppRoute) => {
    router.push(route);
  };

  return (
    <View style={styles.screen}>
      <StatusBar barStyle="dark-content" />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.eyebrow}>KISANMITRA / DASHBOARD</Text>
            <Text style={styles.heading}>Farm Overview</Text>
            <Text style={styles.headerSubtitle}>
              Manage your farm activities in one place
            </Text>
          </View>

          <Pressable
            style={styles.notificationButton}
            onPress={() => navigate("/notification")}
            accessibilityRole="button"
            accessibilityLabel="Notifications"
          >
            <Ionicons
              name="notifications-outline"
              size={23}
              color={COLORS.dark}
            />
            <View style={styles.notificationDot} />
          </Pressable>
        </View>

        {/* Farm Banner */}
        <View style={styles.banner}>
          <Image
            source={{
              uri: "https://images.pexels.com/photos/1595104/pexels-photo-1595104.jpeg",
            }}
            style={styles.bannerImage}
          />

          <View style={styles.bannerOverlay} />

          <View style={styles.bannerContent}>
            <View style={styles.bannerTag}>
              <Ionicons name="leaf" size={13} color="#FFFFFF" />
              <Text style={styles.bannerTagText}>SMART FARMING</Text>
            </View>

            <Text style={styles.bannerTitle}>
              Grow Better.{"\n"}Harvest More.
            </Text>

            <Text style={styles.bannerSubtitle}>
              Make informed decisions for a healthier farm.
            </Text>

            <Pressable
              style={styles.bannerButton}
              onPress={() => navigate("/explore")}
            >
              <Text style={styles.bannerButtonText}>Explore Services</Text>
              <Ionicons
                name="arrow-forward"
                size={16}
                color={COLORS.primary}
              />
            </Pressable>
          </View>
        </View>

        {/* Farm Statistics */}
        <View style={styles.sectionHeader}>
          <View>
            <Text style={styles.sectionTitle}>Farm Statistics</Text>
            <Text style={styles.sectionSubtitle}>
              Your farm at a glance
            </Text>
          </View>

          <View style={styles.sampleBadge}>
            <Text style={styles.sampleText}>SAMPLE DATA</Text>
          </View>
        </View>

        <View style={styles.statsGrid}>
          <StatCard
            icon="grid-outline"
            label="Total Land"
            value="5.0"
            unit="Acres"
            color={COLORS.green}
            background={COLORS.lightGreen}
          />

          <StatCard
            icon="leaf-outline"
            label="Active Crops"
            value="04"
            unit="Crops"
            color={COLORS.orange}
            background="#FFF2E2"
          />

          <StatCard
            icon="calendar-outline"
            label="Farm Tasks"
            value="08"
            unit="Activities"
            color={COLORS.blue}
            background="#EAF2FA"
          />

          <StatCard
            icon="analytics-outline"
            label="Crop Health"
            value="Good"
            unit="Overview"
            color={COLORS.purple}
            background="#F0ECF8"
          />
        </View>

        {/* Crops */}
        <View style={styles.sectionHeader}>
          <View>
            <Text style={styles.sectionTitle}>Your Crops</Text>
            <Text style={styles.sectionSubtitle}>
              Monitor crop growth progress
            </Text>
          </View>

          <Pressable onPress={() => navigate("/explore")}>
            <Text style={styles.viewAll}>View all</Text>
          </Pressable>
        </View>

        {crops.map((crop) => (
          <View key={crop.name} style={styles.cropCard}>
            <Image source={{ uri: crop.image }} style={styles.cropImage} />

            <View style={styles.cropDetails}>
              <View style={styles.cropTitleRow}>
                <Text style={styles.cropName}>{crop.name}</Text>

                <View style={styles.growingBadge}>
                  <Text style={styles.growingText}>Active</Text>
                </View>
              </View>

              <Text style={styles.cropVariety}>
                {crop.variety} · {crop.stage}
              </Text>

              <View style={styles.progressHeader}>
                <Text style={styles.progressLabel}>Growth progress</Text>
                <Text style={styles.progressValue}>
                  {crop.progress}%
                </Text>
              </View>

              <View style={styles.progressTrack}>
                <View
                  style={[
                    styles.progressFill,
                    {
                      width: `${crop.progress}%`,
                      backgroundColor: crop.color,
                    },
                  ]}
                />
              </View>
            </View>
          </View>
        ))}

        {/* Quick Actions */}
        <View style={styles.sectionHeader}>
          <View>
            <Text style={styles.sectionTitle}>Quick Actions</Text>
            <Text style={styles.sectionSubtitle}>
              Essential farming services
            </Text>
          </View>
        </View>

        <View style={styles.actionsGrid}>
          <ActionCard
            icon="scan-outline"
            title="Crop Diagnosis"
            subtitle="Check crop problems"
            color={COLORS.green}
            background={COLORS.lightGreen}
            onPress={() => navigate("/diagnosis")}
          />

          <ActionCard
            icon="storefront-outline"
            title="Krishi Kendra"
            subtitle="Farming essentials"
            color={COLORS.orange}
            background="#FFF2E2"
            onPress={() => navigate("/krishi-kendra")}
          />

          <ActionCard
            icon="people-outline"
            title="Expert Advice"
            subtitle="Talk to specialists"
            color={COLORS.blue}
            background="#EAF2FA"
            onPress={() => navigate("/expert")}
          />

          <ActionCard
            icon="trending-up-outline"
            title="Market Rates"
            subtitle="Check crop prices"
            color={COLORS.purple}
            background="#F0ECF8"
            onPress={() => navigate("/market")}
          />
        </View>

        {/* Market Overview */}
        <View style={styles.sectionHeader}>
          <View>
            <Text style={styles.sectionTitle}>Market Overview</Text>
            <Text style={styles.sectionSubtitle}>
              Example crop price indicators
            </Text>
          </View>

          <Pressable onPress={() => navigate("/market")}>
            <Text style={styles.viewAll}>See market</Text>
          </Pressable>
        </View>

        <View style={styles.marketCard}>
          {marketPrices.map((item, index) => (
            <View
              key={item.name}
              style={[
                styles.marketRow,
                index !== marketPrices.length - 1 && styles.marketDivider,
              ]}
            >
              <View style={styles.marketIcon}>
                <Ionicons
                  name="leaf-outline"
                  size={19}
                  color={COLORS.primary}
                />
              </View>

              <View style={styles.marketNameContainer}>
                <Text style={styles.marketName}>{item.name}</Text>
                <Text style={styles.marketUnit}>
                  Illustrative rate / quintal
                </Text>
              </View>

              <View style={styles.marketPriceContainer}>
                <Text style={styles.marketPrice}>{item.price}</Text>
                <Text
                  style={[
                    styles.marketChange,
                    {
                      color: item.positive ? COLORS.green : "#C65C52",
                    },
                  ]}
                >
                  {item.change}
                </Text>
              </View>
            </View>
          ))}

          <Text style={styles.marketDisclaimer}>
            Illustrative figures only. Not live mandi prices.
          </Text>
        </View>

        {/* Farm Activities */}
        <View style={styles.sectionHeader}>
          <View>
            <Text style={styles.sectionTitle}>Farm Activities</Text>
            <Text style={styles.sectionSubtitle}>
              Suggested activities for your farm
            </Text>
          </View>
        </View>

        <View style={styles.activityCard}>
          {activities.map((activity, index) => (
            <View
              key={activity.title}
              style={[
                styles.activityRow,
                index !== activities.length - 1 && styles.activityDivider,
              ]}
            >
              <View
                style={[
                  styles.activityIcon,
                  { backgroundColor: activity.background },
                ]}
              >
                <Ionicons
                  name={activity.icon}
                  size={21}
                  color={activity.color}
                />
              </View>

              <View style={styles.activityContent}>
                <Text style={styles.activityTitle}>
                  {activity.title}
                </Text>
                <Text style={styles.activitySubtitle}>
                  {activity.subtitle}
                </Text>
              </View>

              <Text style={styles.activityTime}>{activity.time}</Text>
            </View>
          ))}
        </View>

        {/* Expert Support */}
        <Pressable
          style={styles.expertBanner}
          onPress={() => navigate("/expert")}
        >
          <View style={styles.expertIcon}>
            <Ionicons
              name="chatbubbles-outline"
              size={24}
              color="#FFFFFF"
            />
          </View>

          <View style={styles.expertContent}>
            <Text style={styles.expertTitle}>
              Need farming guidance?
            </Text>
            <Text style={styles.expertSubtitle}>
              Connect with an agricultural expert.
            </Text>
          </View>

          <Ionicons
            name="arrow-forward-circle"
            size={27}
            color="#FFFFFF"
          />
        </Pressable>

        <View style={styles.footer}>
          <Text style={styles.footerText}>
            KisanMitra · Smart Farming Companion
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

type StatCardProps = {
  icon: IconName;
  label: string;
  value: string;
  unit: string;
  color: string;
  background: string;
};

function StatCard({
  icon,
  label,
  value,
  unit,
  color,
  background,
}: StatCardProps) {
  return (
    <View style={styles.statCard}>
      <View style={[styles.statIcon, { backgroundColor: background }]}>
        <Ionicons name={icon} size={21} color={color} />
      </View>

      <Text style={styles.statLabel}>{label}</Text>

      <View style={styles.statValueRow}>
        <Text style={styles.statValue}>{value}</Text>
        <Text style={styles.statUnit}>{unit}</Text>
      </View>
    </View>
  );
}

type ActionCardProps = {
  icon: IconName;
  title: string;
  subtitle: string;
  color: string;
  background: string;
  onPress: () => void;
};

function ActionCard({
  icon,
  title,
  subtitle,
  color,
  background,
  onPress,
}: ActionCardProps) {
  return (
    <Pressable
      style={({ pressed }) => [
        styles.actionCard,
        pressed && styles.pressed,
      ]}
      onPress={onPress}
      accessibilityRole="button"
    >
      <View style={[styles.actionIcon, { backgroundColor: background }]}>
        <Ionicons name={icon} size={23} color={color} />
      </View>

      <Text style={styles.actionTitle}>{title}</Text>
      <Text style={styles.actionSubtitle}>{subtitle}</Text>

      <Ionicons
        name="arrow-forward"
        size={16}
        color={COLORS.muted}
        style={styles.actionArrow}
      />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  screen: {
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
    marginBottom: 22,
  },

  eyebrow: {
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 1.4,
    color: COLORS.green,
    marginBottom: 6,
  },

  heading: {
    fontSize: 27,
    fontWeight: "800",
    color: COLORS.dark,
  },

  headerSubtitle: {
    fontSize: 11,
    color: COLORS.muted,
    marginTop: 5,
  },

  notificationButton: {
    width: 45,
    height: 45,
    borderRadius: 15,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: "center",
    justifyContent: "center",
  },

  notificationDot: {
    position: "absolute",
    top: 9,
    right: 10,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#E46E56",
  },

  banner: {
    height: 205,
    borderRadius: 20,
    overflow: "hidden",
    marginBottom: 27,
    backgroundColor: COLORS.primary,
  },

  bannerImage: {
    width: "100%",
    height: "100%",
    position: "absolute",
  },

 bannerOverlay: {
  position: "absolute",
  top: 0,
  right: 0,
  bottom: 0,
  left: 0,
  backgroundColor: "rgba(15, 48, 28, 0.60)",
},
  bannerContent: {
    padding: 19,
  },

  bannerTag: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },

  bannerTagText: {
    color: "#FFFFFF",
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 1.2,
  },

  bannerTitle: {
    fontSize: 26,
    lineHeight: 31,
    fontWeight: "900",
    color: "#FFFFFF",
    marginTop: 11,
  },

  bannerSubtitle: {
    color: "#F1F5EE",
    fontSize: 10,
    marginTop: 5,
  },

  bannerButton: {
    backgroundColor: "#FFFFFF",
    alignSelf: "flex-start",
    borderRadius: 9,
    paddingHorizontal: 12,
    paddingVertical: 9,
    marginTop: 13,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },

  bannerButtonText: {
    color: COLORS.primary,
    fontSize: 10,
    fontWeight: "800",
  },

  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 14,
    marginTop: 5,
  },

  sectionTitle: {
    fontSize: 17,
    fontWeight: "800",
    color: COLORS.dark,
  },

  sectionSubtitle: {
    fontSize: 10,
    color: COLORS.muted,
    marginTop: 4,
  },

  sampleBadge: {
    backgroundColor: "#FFF2E2",
    paddingHorizontal: 9,
    paddingVertical: 6,
    borderRadius: 7,
  },

  sampleText: {
    fontSize: 8,
    color: "#B7782C",
    fontWeight: "800",
    letterSpacing: 0.5,
  },

  statsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 11,
    marginBottom: 26,
  },

  statCard: {
    width: "48%",
    flexGrow: 1,
    backgroundColor: COLORS.white,
    borderRadius: 15,
    padding: 14,
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  statIcon: {
    width: 39,
    height: 39,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },

  statLabel: {
    fontSize: 10,
    color: COLORS.muted,
    fontWeight: "600",
  },

  statValueRow: {
    flexDirection: "row",
    alignItems: "baseline",
    gap: 5,
    marginTop: 5,
  },

  statValue: {
    fontSize: 22,
    fontWeight: "900",
    color: COLORS.dark,
  },

  statUnit: {
    fontSize: 9,
    color: COLORS.muted,
  },

  viewAll: {
    color: COLORS.green,
    fontSize: 11,
    fontWeight: "800",
  },

  cropCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.white,
    borderRadius: 15,
    padding: 11,
    marginBottom: 11,
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  cropImage: {
    width: 87,
    height: 91,
    borderRadius: 11,
    backgroundColor: COLORS.lightGreen,
  },

  cropDetails: {
    flex: 1,
    marginLeft: 13,
  },

  cropTitleRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  cropName: {
    fontSize: 14,
    fontWeight: "800",
    color: COLORS.dark,
  },

  growingBadge: {
    backgroundColor: COLORS.lightGreen,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },

  growingText: {
    color: COLORS.green,
    fontSize: 8,
    fontWeight: "800",
  },

  cropVariety: {
    color: COLORS.muted,
    fontSize: 9,
    marginTop: 5,
  },

  progressHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 13,
    marginBottom: 6,
  },

  progressLabel: {
    color: COLORS.muted,
    fontSize: 9,
  },

  progressValue: {
    color: COLORS.dark,
    fontSize: 10,
    fontWeight: "800",
  },

  progressTrack: {
    height: 6,
    backgroundColor: "#EDF1EB",
    borderRadius: 5,
    overflow: "hidden",
  },

  progressFill: {
    height: "100%",
    borderRadius: 5,
  },

  actionsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 11,
    marginBottom: 27,
  },

  actionCard: {
    width: "48%",
    flexGrow: 1,
    minHeight: 139,
    padding: 13,
    borderRadius: 15,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  actionIcon: {
    width: 39,
    height: 39,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },

  actionTitle: {
    fontSize: 12,
    fontWeight: "800",
    color: COLORS.dark,
  },

  actionSubtitle: {
    fontSize: 9,
    color: COLORS.muted,
    marginTop: 5,
  },

  actionArrow: {
    position: "absolute",
    right: 12,
    top: 15,
  },

  pressed: {
    opacity: 0.75,
  },

  marketCard: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    paddingHorizontal: 14,
    paddingTop: 5,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: 27,
  },

  marketRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 13,
  },

  marketDivider: {
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },

  marketIcon: {
    width: 37,
    height: 37,
    borderRadius: 11,
    backgroundColor: COLORS.lightGreen,
    alignItems: "center",
    justifyContent: "center",
  },

  marketNameContainer: {
    flex: 1,
    marginLeft: 11,
  },

  marketName: {
    fontSize: 12,
    color: COLORS.dark,
    fontWeight: "800",
  },

  marketUnit: {
    fontSize: 8,
    color: COLORS.muted,
    marginTop: 4,
  },

  marketPriceContainer: {
    alignItems: "flex-end",
  },

  marketPrice: {
    fontSize: 13,
    color: COLORS.dark,
    fontWeight: "800",
  },

  marketChange: {
    fontSize: 9,
    fontWeight: "700",
    marginTop: 3,
  },

  marketDisclaimer: {
    fontSize: 8,
    color: COLORS.muted,
    paddingVertical: 10,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },

  activityCard: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    paddingHorizontal: 13,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: 23,
  },

  activityRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 13,
  },

  activityDivider: {
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },

  activityIcon: {
    width: 39,
    height: 39,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },

  activityContent: {
    flex: 1,
    marginLeft: 11,
  },

  activityTitle: {
    fontSize: 11,
    fontWeight: "800",
    color: COLORS.dark,
  },

  activitySubtitle: {
    fontSize: 9,
    color: COLORS.muted,
    marginTop: 4,
  },

  activityTime: {
    fontSize: 9,
    color: COLORS.green,
    fontWeight: "700",
  },

  expertBanner: {
    backgroundColor: COLORS.primary,
    borderRadius: 16,
    padding: 15,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
  },

  expertIcon: {
    width: 42,
    height: 42,
    borderRadius: 13,
    backgroundColor: "rgba(255,255,255,0.16)",
    alignItems: "center",
    justifyContent: "center",
  },

  expertContent: {
    flex: 1,
    marginLeft: 11,
  },

  expertTitle: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "800",
  },

  expertSubtitle: {
    color: "#DCE9DE",
    fontSize: 9,
    marginTop: 4,
  },

  footer: {
    alignItems: "center",
    paddingVertical: 10,
  },

  footerText: {
    color: COLORS.muted,
    fontSize: 9,
  },
});
