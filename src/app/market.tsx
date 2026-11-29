import React, { useMemo, useState } from "react";
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Pressable,
  TextInput,
  StatusBar,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";

type IconName = React.ComponentProps<typeof Ionicons>["name"];

type Category =
  | "All"
  | "Cereals"
  | "Pulses"
  | "Oilseeds"
  | "Cash Crops";

type MarketItem = {
  id: string;
  name: string;
  hindiName: string;
  category: Exclude<Category, "All">;
  price: number;
  change: number;
  market: string;
  icon: IconName;
  color: string;
  background: string;
};

const COLORS = {
  background: "#F7F9F5",
  white: "#FFFFFF",
  primary: "#245C3A",
  dark: "#183D2A",
  green: "#4F8A58",
  lightGreen: "#EAF3E9",
  text: "#26372C",
  muted: "#849087",
  border: "#E8EDE6",
  red: "#C65C52",
  blue: "#5688B8",
  orange: "#E99A45",
  purple: "#8B75B7",
};

const categories: Category[] = [
  "All",
  "Cereals",
  "Pulses",
  "Oilseeds",
  "Cash Crops",
];

// Illustrative values only. Replace with verified mandi API data later.
const marketData: MarketItem[] = [
  {
    id: "1",
    name: "Rice",
    hindiName: "धान",
    category: "Cereals",
    price: 2320,
    change: 2.4,
    market: "Demo Market",
    icon: "leaf-outline",
    color: COLORS.green,
    background: "#EAF3E9",
  },
  {
    id: "2",
    name: "Wheat",
    hindiName: "गेहूँ",
    category: "Cereals",
    price: 2425,
    change: 1.8,
    market: "Demo Market",
    icon: "nutrition-outline",
    color: COLORS.orange,
    background: "#FFF2E2",
  },
  {
    id: "3",
    name: "Maize",
    hindiName: "मक्का",
    category: "Cereals",
    price: 2090,
    change: -0.6,
    market: "Demo Market",
    icon: "leaf-outline",
    color: COLORS.green,
    background: "#EAF3E9",
  },
  {
    id: "4",
    name: "Gram",
    hindiName: "चना",
    category: "Pulses",
    price: 5650,
    change: 1.2,
    market: "Demo Market",
    icon: "nutrition-outline",
    color: COLORS.purple,
    background: "#F0ECF8",
  },
  {
    id: "5",
    name: "Lentil",
    hindiName: "मसूर",
    category: "Pulses",
    price: 6200,
    change: -0.3,
    market: "Demo Market",
    icon: "nutrition-outline",
    color: COLORS.purple,
    background: "#F0ECF8",
  },
  {
    id: "6",
    name: "Soybean",
    hindiName: "सोयाबीन",
    category: "Oilseeds",
    price: 4650,
    change: 1.5,
    market: "Demo Market",
    icon: "flower-outline",
    color: COLORS.blue,
    background: "#EAF2FA",
  },
  {
    id: "7",
    name: "Mustard",
    hindiName: "सरसों",
    category: "Oilseeds",
    price: 5800,
    change: 0.9,
    market: "Demo Market",
    icon: "flower-outline",
    color: COLORS.blue,
    background: "#EAF2FA",
  },
  {
    id: "8",
    name: "Cotton",
    hindiName: "कपास",
    category: "Cash Crops",
    price: 7100,
    change: -1.1,
    market: "Demo Market",
    icon: "flower-outline",
    color: COLORS.orange,
    background: "#FFF2E2",
  },
];

export default function MarketScreen() {
  const router = useRouter();

  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] =
    useState<Category>("All");

  const filteredItems = useMemo(() => {
    const query = search.trim().toLowerCase();

    return marketData.filter((item) => {
      const categoryMatch =
        selectedCategory === "All" ||
        item.category === selectedCategory;

      const searchMatch =
        item.name.toLowerCase().includes(query) ||
        item.hindiName.includes(query) ||
        item.category.toLowerCase().includes(query);

      return categoryMatch && searchMatch;
    });
  }, [search, selectedCategory]);

  const positiveCount = marketData.filter(
    (item) => item.change > 0
  ).length;

  const negativeCount = marketData.filter(
    (item) => item.change < 0
  ).length;

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
      >
        {/* Header */}
        <View style={styles.header}>
          <Pressable
            style={styles.backButton}
            onPress={() => router.replace("/dashboard")}
            accessibilityRole="button"
            accessibilityLabel="Go to dashboard"
          >
            <Ionicons
              name="arrow-back"
              size={21}
              color={COLORS.dark}
            />
          </Pressable>

          <View style={styles.headerContent}>
            <Text style={styles.headerTitle}>Market Prices</Text>
            <Text style={styles.headerSubtitle}>
              Agricultural commodity overview
            </Text>
          </View>

          <View style={styles.headerIcon}>
            <Ionicons
              name="stats-chart-outline"
              size={22}
              color={COLORS.primary}
            />
          </View>
        </View>

        {/* Market Banner */}
        <View style={styles.heroCard}>
          <View style={styles.heroContent}>
            <View style={styles.heroTag}>
              <Ionicons
                name="trending-up"
                size={13}
                color={COLORS.primary}
              />
              <Text style={styles.heroTagText}>
                MARKET OVERVIEW
              </Text>
            </View>

            <Text style={styles.heroTitle}>
              Know Your Crop Value
            </Text>

            <Text style={styles.heroSubtitle}>
              Explore indicative prices of agricultural commodities.
            </Text>
          </View>

          <View style={styles.heroIcon}>
            <Ionicons
              name="analytics-outline"
              size={34}
              color={COLORS.primary}
            />
          </View>
        </View>

        {/* Demo Notice */}
        <View style={styles.demoNotice}>
          <Ionicons
            name="information-circle-outline"
            size={19}
            color="#A46A27"
          />

          <View style={styles.demoContent}>
            <Text style={styles.demoTitle}>
              Demonstration Market Data
            </Text>
            <Text style={styles.demoDescription}>
              Prices and trends are illustrative, not live mandi rates.
              Verify prices with your local mandi before selling.
            </Text>
          </View>
        </View>

        {/* Summary */}
        <View style={styles.sectionHeader}>
          <View>
            <Text style={styles.sectionTitle}>
              Market Summary
            </Text>
            <Text style={styles.sectionSubtitle}>
              Indicative commodity trends
            </Text>
          </View>
        </View>

        <View style={styles.summaryGrid}>
          <View style={styles.summaryCard}>
            <View style={styles.summaryIconGreen}>
              <Ionicons
                name="trending-up"
                size={20}
                color={COLORS.green}
              />
            </View>

            <Text style={styles.summaryValue}>
              {positiveCount}
            </Text>

            <Text style={styles.summaryLabel}>
              Positive Trends
            </Text>
          </View>

          <View style={styles.summaryCard}>
            <View style={styles.summaryIconRed}>
              <Ionicons
                name="trending-down"
                size={20}
                color={COLORS.red}
              />
            </View>

            <Text style={styles.summaryValue}>
              {negativeCount}
            </Text>

            <Text style={styles.summaryLabel}>
              Negative Trends
            </Text>
          </View>
        </View>

        {/* Search */}
        <View style={styles.searchContainer}>
          <Ionicons
            name="search-outline"
            size={20}
            color={COLORS.muted}
          />

          <TextInput
            style={styles.searchInput}
            placeholder="Search crop name..."
            placeholderTextColor="#9AA69D"
            value={search}
            onChangeText={setSearch}
          />

          {search.length > 0 && (
            <Pressable onPress={() => setSearch("")}>
              <Ionicons
                name="close-circle"
                size={19}
                color={COLORS.muted}
              />
            </Pressable>
          )}
        </View>

        {/* Categories */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>
            Crop Categories
          </Text>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoryList}
        >
          {categories.map((category) => {
            const active = selectedCategory === category;

            return (
              <Pressable
                key={category}
                onPress={() => setSelectedCategory(category)}
                style={[
                  styles.categoryButton,
                  active && styles.activeCategory,
                ]}
              >
                <Text
                  style={[
                    styles.categoryText,
                    active && styles.activeCategoryText,
                  ]}
                >
                  {category}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>

        {/* Commodity List */}
        <View style={styles.listHeader}>
          <View>
            <Text style={styles.sectionTitle}>
              Crop Price List
            </Text>
            <Text style={styles.sectionSubtitle}>
              {filteredItems.length} commodities listed
            </Text>
          </View>

          <View style={styles.quintalBadge}>
            <Text style={styles.quintalText}>
              PER QUINTAL
            </Text>
          </View>
        </View>

        <View style={styles.priceCard}>
          {filteredItems.map((item, index) => {
            const positive = item.change >= 0;

            return (
              <View
                key={item.id}
                style={[
                  styles.priceRow,
                  index !== filteredItems.length - 1 &&
                    styles.rowDivider,
                ]}
              >
                <View
                  style={[
                    styles.cropIcon,
                    { backgroundColor: item.background },
                  ]}
                >
                  <Ionicons
                    name={item.icon}
                    size={22}
                    color={item.color}
                  />
                </View>

                <View style={styles.cropDetails}>
                  <Text style={styles.cropName}>
                    {item.name}
                  </Text>

                  <Text style={styles.cropHindi}>
                    {item.hindiName} · {item.category}
                  </Text>

                  <Text style={styles.marketName}>
                    {item.market}
                  </Text>
                </View>

                <View style={styles.priceDetails}>
                  <Text style={styles.priceValue}>
                    ₹{item.price.toLocaleString("en-IN")}
                  </Text>

                  <View
                    style={[
                      styles.changeBadge,
                      positive
                        ? styles.positiveBadge
                        : styles.negativeBadge,
                    ]}
                  >
                    <Ionicons
                      name={
                        positive
                          ? "arrow-up"
                          : "arrow-down"
                      }
                      size={11}
                      color={positive ? COLORS.green : COLORS.red}
                    />

                    <Text
                      style={[
                        styles.changeText,
                        {
                          color: positive
                            ? COLORS.green
                            : COLORS.red,
                        },
                      ]}
                    >
                      {Math.abs(item.change).toFixed(1)}%
                    </Text>
                  </View>
                </View>
              </View>
            );
          })}

          {filteredItems.length === 0 && (
            <View style={styles.emptyState}>
              <Ionicons
                name="search-outline"
                size={34}
                color={COLORS.muted}
              />

              <Text style={styles.emptyTitle}>
                No crops found
              </Text>

              <Text style={styles.emptySubtitle}>
                Try another crop name or category.
              </Text>
            </View>
          )}
        </View>

        {/* Selling Advice */}
        <View style={styles.adviceCard}>
          <View style={styles.adviceIcon}>
            <Ionicons
              name="bulb-outline"
              size={22}
              color={COLORS.primary}
            />
          </View>

          <View style={styles.adviceContent}>
            <Text style={styles.adviceTitle}>
              Before Selling Your Crops
            </Text>

            <Text style={styles.adviceDescription}>
              Compare prices at nearby mandis, check crop quality
              requirements and confirm the actual selling rate.
            </Text>
          </View>
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <Ionicons
            name="leaf-outline"
            size={17}
            color={COLORS.primary}
          />

          <Text style={styles.footerText}>
            KisanMitra · Supporting Better Farming Decisions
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
    paddingTop: 14,
    paddingBottom: 35,
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 23,
  },

  backButton: {
    width: 43,
    height: 43,
    borderRadius: 14,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: "center",
    justifyContent: "center",
  },

  headerContent: {
    flex: 1,
    marginLeft: 13,
  },

  headerTitle: {
    fontSize: 20,
    fontWeight: "900",
    color: COLORS.dark,
  },

  headerSubtitle: {
    fontSize: 10,
    color: COLORS.muted,
    marginTop: 4,
  },

  headerIcon: {
    width: 43,
    height: 43,
    borderRadius: 14,
    backgroundColor: COLORS.lightGreen,
    justifyContent: "center",
    alignItems: "center",
  },

  heroCard: {
    backgroundColor: "#E6F4E9",
    borderRadius: 20,
    padding: 19,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
  },

  heroContent: {
    flex: 1,
  },

  heroTag: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginBottom: 10,
  },

  heroTagText: {
    fontSize: 9,
    fontWeight: "900",
    color: COLORS.primary,
    letterSpacing: 1,
  },

  heroTitle: {
    fontSize: 21,
    fontWeight: "900",
    color: COLORS.dark,
  },

  heroSubtitle: {
    fontSize: 11,
    lineHeight: 17,
    color: "#597461",
    marginTop: 7,
  },

  heroIcon: {
    width: 57,
    height: 57,
    borderRadius: 18,
    backgroundColor: COLORS.white,
    alignItems: "center",
    justifyContent: "center",
    marginLeft: 8,
  },

  demoNotice: {
    flexDirection: "row",
    alignItems: "flex-start",
    backgroundColor: "#FFF6E8",
    borderWidth: 1,
    borderColor: "#F3E5C9",
    borderRadius: 13,
    padding: 12,
    gap: 9,
    marginBottom: 24,
  },

  demoContent: {
    flex: 1,
  },

  demoTitle: {
    fontSize: 11,
    fontWeight: "900",
    color: "#895C26",
  },

  demoDescription: {
    fontSize: 10,
    lineHeight: 15,
    color: "#987449",
    marginTop: 4,
  },

  sectionHeader: {
    marginBottom: 13,
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: "900",
    color: COLORS.dark,
  },

  sectionSubtitle: {
    fontSize: 10,
    color: COLORS.muted,
    marginTop: 4,
  },

  summaryGrid: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 23,
  },

  summaryCard: {
    flex: 1,
    backgroundColor: COLORS.white,
    borderRadius: 15,
    padding: 14,
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  summaryIconGreen: {
    width: 37,
    height: 37,
    borderRadius: 11,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: COLORS.lightGreen,
    marginBottom: 10,
  },

  summaryIconRed: {
    width: 37,
    height: 37,
    borderRadius: 11,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FCEDEA",
    marginBottom: 10,
  },

  summaryValue: {
    fontSize: 23,
    fontWeight: "900",
    color: COLORS.dark,
  },

  summaryLabel: {
    fontSize: 10,
    color: COLORS.muted,
    marginTop: 4,
  },

  searchContainer: {
    height: 51,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 13,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 13,
    gap: 10,
    marginBottom: 23,
  },

  searchInput: {
    flex: 1,
    fontSize: 12,
    color: COLORS.text,
  },

  categoryList: {
    gap: 8,
    paddingBottom: 23,
  },

  categoryButton: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 10,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  activeCategory: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },

  categoryText: {
    fontSize: 10,
    fontWeight: "800",
    color: COLORS.text,
  },

  activeCategoryText: {
    color: COLORS.white,
  },

  listHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 13,
  },

  quintalBadge: {
    backgroundColor: COLORS.lightGreen,
    borderRadius: 7,
    paddingHorizontal: 9,
    paddingVertical: 7,
  },

  quintalText: {
    color: COLORS.primary,
    fontSize: 8,
    fontWeight: "900",
    letterSpacing: 0.5,
  },

  priceCard: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: 13,
    marginBottom: 20,
  },

  priceRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 14,
  },

  rowDivider: {
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },

  cropIcon: {
    height: 43,
    width: 43,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },

  cropDetails: {
    flex: 1,
    marginLeft: 11,
  },

  cropName: {
    fontSize: 12,
    fontWeight: "900",
    color: COLORS.dark,
  },

  cropHindi: {
    fontSize: 10,
    color: COLORS.muted,
    marginTop: 4,
  },

  marketName: {
    fontSize: 8,
    color: COLORS.muted,
    marginTop: 4,
  },

  priceDetails: {
    alignItems: "flex-end",
    marginLeft: 5,
  },

  priceValue: {
    fontSize: 13,
    fontWeight: "900",
    color: COLORS.dark,
  },

  changeBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 3,
    borderRadius: 6,
    paddingHorizontal: 6,
    paddingVertical: 4,
    marginTop: 5,
  },

  positiveBadge: {
    backgroundColor: "#EAF5EB",
  },

  negativeBadge: {
    backgroundColor: "#FCEDEA",
  },

  changeText: {
    fontSize: 9,
    fontWeight: "900",
  },

  emptyState: {
    alignItems: "center",
    paddingVertical: 35,
  },

  emptyTitle: {
    fontSize: 14,
    fontWeight: "800",
    color: COLORS.dark,
    marginTop: 12,
  },

  emptySubtitle: {
    fontSize: 10,
    color: COLORS.muted,
    marginTop: 5,
  },

  adviceCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.lightGreen,
    borderRadius: 15,
    padding: 14,
    marginBottom: 23,
  },

  adviceIcon: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: COLORS.white,
    justifyContent: "center",
    alignItems: "center",
  },

  adviceContent: {
    flex: 1,
    marginLeft: 11,
  },

  adviceTitle: {
    fontSize: 11,
    fontWeight: "900",
    color: COLORS.dark,
  },

  adviceDescription: {
    fontSize: 10,
    lineHeight: 15,
    color: "#597461",
    marginTop: 5,
  },

  footer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 7,
    paddingVertical: 10,
  },

  footerText: {
    fontSize: 9,
    color: COLORS.muted,
    fontWeight: "600",
  },
});