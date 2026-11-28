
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
  redBg: "#FDECEC",
};

const categories = ["All", "Cereals", "Pulses", "Vegetables"];

const marketData = [
  { name: "Rice", hindi: "धान", category: "Cereals", price: 2380, previous: 2320, unit: "Quintal", icon: "nutrition-outline", color: "#267A48", bg: "#E5F5E9", market: "Indicative sample" },
  { name: "Wheat", hindi: "गेहूं", category: "Cereals", price: 2650, previous: 2700, unit: "Quintal", icon: "leaf-outline", color: "#B7791F", bg: "#FFF7D9", market: "Indicative sample" },
  { name: "Maize", hindi: "मक्का", category: "Cereals", price: 2150, previous: 2080, unit: "Quintal", icon: "flower-outline", color: "#D97732", bg: "#FFF1E5", market: "Indicative sample" },
  { name: "Gram", hindi: "चना", category: "Pulses", price: 5600, previous: 5500, unit: "Quintal", icon: "ellipse-outline", color: "#7656C8", bg: "#F1ECFF", market: "Indicative sample" },
  { name: "Tomato", hindi: "टमाटर", category: "Vegetables", price: 1800, previous: 1950, unit: "Quintal", icon: "nutrition-outline", color: "#D94F45", bg: "#FDECEC", market: "Indicative sample" },
  { name: "Potato", hindi: "आलू", category: "Vegetables", price: 1400, previous: 1350, unit: "Quintal", icon: "ellipse-outline", color: "#B7791F", bg: "#FFF7D9", market: "Indicative sample" },
];

export default function MarketScreen() {
  const router = useRouter();
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredData = useMemo(() => {
    return marketData.filter((item) => {
      const matchesCategory =
        selectedCategory === "All" ||
        item.category === selectedCategory;

      const matchesSearch =
        item.name.toLowerCase().includes(search.toLowerCase()) ||
        item.hindi.includes(search);

      return matchesCategory && matchesSearch;
    });
  }, [search, selectedCategory]);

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
            <Text style={styles.headerTitle}>Market Prices</Text>
            <Text style={styles.headerSubtitle}>Agricultural price overview</Text>
          </View>

          <View style={styles.headerIcon}>
            <Ionicons name="trending-up" size={23} color={COLORS.primary} />
          </View>
        </View>

        <View style={styles.heroCard}>
          <View style={styles.heroText}>
            <Text style={styles.heroEyebrow}>MARKET INSIGHTS</Text>
            <Text style={styles.heroTitle}>Know Your Crop Value</Text>
            <Text style={styles.heroDescription}>
              Explore indicative crop prices and make informed decisions.
            </Text>
          </View>

          <View style={styles.heroIcon}>
            <Ionicons name="stats-chart" size={32} color="#267A48" />
          </View>
        </View>

        <View style={styles.notice}>
          <Ionicons name="information-circle-outline" size={18} color="#B7791F" />
          <Text style={styles.noticeText}>
            Demonstration prices only. These are not live mandi rates.
          </Text>
        </View>

        <View style={styles.searchBox}>
          <Ionicons name="search-outline" size={20} color={COLORS.muted} />
          <TextInput
            value={search}
            onChangeText={setSearch}
            placeholder="Search crop name..."
            placeholderTextColor="#98A49B"
            style={styles.searchInput}
          />
          {search.length > 0 && (
            <Pressable onPress={() => setSearch("")}>
              <Ionicons name="close-circle" size={19} color={COLORS.muted} />
            </Pressable>
          )}
        </View>

        <View style={styles.sectionHeader}>
          <View>
            <Text style={styles.sectionTitle}>Crop Categories</Text>
            <Text style={styles.sectionSubtitle}>Browse by crop type</Text>
          </View>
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

        <View style={styles.sectionHeader}>
          <View>
            <Text style={styles.sectionTitle}>Crop Price List</Text>
            <Text style={styles.sectionSubtitle}>
              {filteredData.length} crops available in this sample
            </Text>
          </View>
        </View>

        {filteredData.length > 0 ? (
          filteredData.map((item) => {
            const difference = item.price - item.previous;
            const isUp = difference >= 0;

            return (
              <View key={item.name} style={styles.priceCard}>
                <View style={[styles.cropIcon, { backgroundColor: item.bg }]}>
                  <Ionicons
                    name={item.icon as any}
                    size={25}
                    color={item.color}
                  />
                </View>

                <View style={styles.cropDetails}>
                  <Text style={styles.cropName}>{item.name}</Text>
                  <Text style={styles.cropHindi}>
                    {item.hindi} · {item.category}
                  </Text>
                  <View style={styles.marketLabel}>
                    <Ionicons name="location-outline" size={12} color={COLORS.muted} />
                    <Text style={styles.marketText}>{item.market}</Text>
                  </View>
                </View>

                <View style={styles.priceDetails}>
                  <Text style={styles.price}>
                    ₹{item.price.toLocaleString("en-IN")}
                  </Text>
                  <Text style={styles.priceUnit}>/{item.unit}</Text>

                  <View
                    style={[
                      styles.changeBadge,
                      { backgroundColor: isUp ? COLORS.greenBg : COLORS.redBg },
                    ]}
                  >
                    <Ionicons
                      name={isUp ? "trending-up" : "trending-down"}
                      size={12}
                      color={isUp ? COLORS.primary : "#C44E4E"}
                    />
                    <Text
                      style={[
                        styles.changeText,
                        { color: isUp ? COLORS.primary : "#C44E4E" },
                      ]}
                    >
                      {Math.abs(difference)}
                    </Text>
                  </View>
                </View>
              </View>
            );
          })
        ) : (
          <View style={styles.emptyState}>
            <Ionicons name="search-outline" size={35} color={COLORS.muted} />
            <Text style={styles.emptyTitle}>No crops found</Text>
            <Text style={styles.emptyDescription}>
              Try another crop name or category.
            </Text>
          </View>
        )}

        <View style={styles.bottomCard}>
          <Ionicons name="bulb-outline" size={23} color="#B7791F" />
          <View style={styles.bottomContent}>
            <Text style={styles.bottomTitle}>Smart Selling Tip</Text>
            <Text style={styles.bottomDescription}>
              Compare prices across nearby markets before deciding where to sell.
            </Text>
          </View>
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
  headerIcon: { width: 43, height: 43, borderRadius: 14, backgroundColor: COLORS.greenBg, justifyContent: "center", alignItems: "center" },
  heroCard: { backgroundColor: "#E5F4E8", borderRadius: 20, padding: 19, flexDirection: "row", alignItems: "center", marginBottom: 14 },
  heroText: { flex: 1 },
  heroEyebrow: { fontSize: 9, fontWeight: "900", letterSpacing: 1.2, color: COLORS.primary, marginBottom: 8 },
  heroTitle: { fontSize: 21, fontWeight: "900", color: "#1C492D" },
  heroDescription: { fontSize: 11, lineHeight: 17, color: "#597461", marginTop: 7 },
  heroIcon: { width: 58, height: 58, borderRadius: 18, backgroundColor: "#FFFFFF", alignItems: "center", justifyContent: "center", marginLeft: 8 },
  notice: { flexDirection: "row", alignItems: "center", gap: 8, padding: 12, backgroundColor: "#FFF7E4", borderRadius: 12, marginBottom: 19 },
  noticeText: { flex: 1, fontSize: 10, color: "#866A31", lineHeight: 15 },
  searchBox: { height: 52, flexDirection: "row", alignItems: "center", gap: 10, backgroundColor: COLORS.white, borderRadius: 14, paddingHorizontal: 14, borderWidth: 1, borderColor: COLORS.border, marginBottom: 25 },
  searchInput: { flex: 1, fontSize: 12, color: COLORS.text },
  sectionHeader: { marginBottom: 14 },
  sectionTitle: { fontSize: 17, fontWeight: "900", color: COLORS.text },
  sectionSubtitle: { fontSize: 10, color: COLORS.muted, marginTop: 5 },
  categoryList: { gap: 9, paddingBottom: 25 },
  categoryButton: { paddingHorizontal: 17, paddingVertical: 10, borderRadius: 12, backgroundColor: COLORS.white, borderWidth: 1, borderColor: COLORS.border },
  activeCategory: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  categoryText: { fontSize: 11, fontWeight: "700", color: COLORS.muted },
  activeCategoryText: { color: "#FFFFFF" },
  priceCard: { backgroundColor: COLORS.white, borderRadius: 17, padding: 14, flexDirection: "row", alignItems: "center", borderWidth: 1, borderColor: COLORS.border, marginBottom: 11 },
  cropIcon: { width: 49, height: 49, borderRadius: 15, justifyContent: "center", alignItems: "center" },
  cropDetails: { flex: 1, marginLeft: 12 },
  cropName: { fontSize: 13, fontWeight: "900", color: COLORS.text },
  cropHindi: { fontSize: 10, color: COLORS.muted, marginTop: 4 },
  marketLabel: { flexDirection: "row", alignItems: "center", gap: 3, marginTop: 7 },
  marketText: { fontSize: 9, color: COLORS.muted },
  priceDetails: { alignItems: "flex-end" },
  price: { fontSize: 15, fontWeight: "900", color: COLORS.text },
  priceUnit: { fontSize: 9, color: COLORS.muted, marginTop: 2 },
  changeBadge: { flexDirection: "row", alignItems: "center", gap: 4, borderRadius: 7, paddingHorizontal: 7, paddingVertical: 4, marginTop: 6 },
  changeText: { fontSize: 9, fontWeight: "800" },
  emptyState: { backgroundColor: COLORS.white, borderRadius: 18, padding: 30, alignItems: "center" },
  emptyTitle: { fontSize: 14, fontWeight: "800", color: COLORS.text, marginTop: 12 },
  emptyDescription: { fontSize: 11, color: COLORS.muted, marginTop: 5 },
  bottomCard: { flexDirection: "row", alignItems: "center", gap: 12, backgroundColor: "#FFF7E4", borderRadius: 16, padding: 15, marginTop: 17 },
  bottomContent: { flex: 1 },
  bottomTitle: { fontSize: 12, fontWeight: "900", color: "#79591F" },
  bottomDescription: { fontSize: 10, lineHeight: 16, color: "#8A7448", marginTop: 5 },
});
