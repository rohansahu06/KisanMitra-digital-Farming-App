
import React, { useMemo, useState } from "react";
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Pressable,
  TextInput,
  Image,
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

const categories = [
  { name: "All", icon: "grid-outline" },
  { name: "Seeds", icon: "leaf-outline" },
  { name: "Fertilizers", icon: "flask-outline" },
  { name: "Tools", icon: "construct-outline" },
  { name: "Equipment", icon: "hardware-chip-outline" },
];

const products = [
  {
    id: "1",
    name: "Hybrid Vegetable Seeds",
    category: "Seeds",
    description: "Quality vegetable seed collection",
    price: 249,
    unit: "Pack",
    image: "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=700",
    color: "#267A48",
    bg: "#E5F5E9",
  },
  {
    id: "2",
    name: "Organic Fertilizer",
    category: "Fertilizers",
    description: "Organic soil nutrition",
    price: 399,
    unit: "Bag",
    image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=700",
    color: "#B7791F",
    bg: "#FFF7D9",
  },
  {
    id: "3",
    name: "Garden Hand Tools",
    category: "Tools",
    description: "Essential farming hand tools",
    price: 599,
    unit: "Set",
    image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=700",
    color: "#2874C8",
    bg: "#E8F2FF",
  },
  {
    id: "4",
    name: "Watering Equipment",
    category: "Equipment",
    description: "Practical irrigation equipment",
    price: 899,
    unit: "Unit",
    image: "https://images.unsplash.com/photo-1586771107445-d3ca888129ce?w=700",
    color: "#7656C8",
    bg: "#F1ECFF",
  },
];

export default function KrishiKendraScreen() {
  const router = useRouter();
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [cart, setCart] = useState<string[]>([]);

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const categoryMatch =
        selectedCategory === "All" ||
        product.category === selectedCategory;

      const searchMatch =
        product.name.toLowerCase().includes(search.toLowerCase()) ||
        product.category.toLowerCase().includes(search.toLowerCase());

      return categoryMatch && searchMatch;
    });
  }, [search, selectedCategory]);

  const toggleCart = (id: string) => {
    setCart((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.container}
      >
        {/* Header */}
        <View style={styles.header}>
          <Pressable style={styles.backButton} onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={21} color={COLORS.text} />
          </Pressable>

          <View style={styles.headerText}>
            <Text style={styles.headerTitle}>Krishi Kendra</Text>
            <Text style={styles.headerSubtitle}>Agriculture essentials</Text>
          </View>

          <View style={styles.cartButton}>
            <Ionicons name="bag-outline" size={22} color={COLORS.primary} />
            {cart.length > 0 && (
              <View style={styles.cartBadge}>
                <Text style={styles.cartBadgeText}>{cart.length}</Text>
              </View>
            )}
          </View>
        </View>

        {/* Hero */}
        <View style={styles.heroCard}>
          <View style={styles.heroContent}>
            <Text style={styles.heroEyebrow}>FARMER'S MARKETPLACE</Text>
            <Text style={styles.heroTitle}>
              Everything Your Farm Needs
            </Text>
            <Text style={styles.heroDescription}>
              Explore essential agricultural supplies in one place.
            </Text>
            <View style={styles.heroTag}>
              <Ionicons name="leaf" size={13} color={COLORS.primary} />
              <Text style={styles.heroTagText}>Grow with confidence</Text>
            </View>
          </View>

          <View style={styles.heroIcon}>
            <Ionicons name="basket-outline" size={35} color={COLORS.primary} />
          </View>
        </View>

        {/* Search */}
        <View style={styles.searchBox}>
          <Ionicons name="search-outline" size={20} color={COLORS.muted} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search seeds, fertilizers, tools..."
            placeholderTextColor="#98A49B"
            value={search}
            onChangeText={setSearch}
          />
          {search.length > 0 && (
            <Pressable onPress={() => setSearch("")}>
              <Ionicons name="close-circle" size={19} color={COLORS.muted} />
            </Pressable>
          )}
        </View>

        {/* Categories */}
        <View style={styles.sectionHeader}>
          <View>
            <Text style={styles.sectionTitle}>Categories</Text>
            <Text style={styles.sectionSubtitle}>Explore farm essentials</Text>
          </View>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoryList}
        >
          {categories.map((category) => {
            const active = selectedCategory === category.name;

            return (
              <Pressable
                key={category.name}
                onPress={() => setSelectedCategory(category.name)}
                style={[
                  styles.categoryItem,
                  active && styles.activeCategory,
                ]}
              >
                <Ionicons
                  name={category.icon as any}
                  size={18}
                  color={active ? "#FFFFFF" : COLORS.primary}
                />
                <Text
                  style={[
                    styles.categoryText,
                    active && styles.activeCategoryText,
                  ]}
                >
                  {category.name}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>

        {/* Products */}
        <View style={styles.sectionHeader}>
          <View>
            <Text style={styles.sectionTitle}>Featured Products</Text>
            <Text style={styles.sectionSubtitle}>
              {filteredProducts.length} products available
            </Text>
          </View>
        </View>

        <View style={styles.productGrid}>
          {filteredProducts.map((product) => {
            const added = cart.includes(product.id);

            return (
              <View key={product.id} style={styles.productCard}>
                <View style={styles.productImageContainer}>
                  <Image
                    source={{ uri: product.image }}
                    style={styles.productImage}
                    resizeMode="cover"
                  />
                  <View style={styles.productCategoryBadge}>
                    <Text style={styles.productCategoryText}>
                      {product.category}
                    </Text>
                  </View>
                </View>

                <View style={styles.productInfo}>
                  <Text style={styles.productName} numberOfLines={2}>
                    {product.name}
                  </Text>

                  <Text style={styles.productDescription} numberOfLines={2}>
                    {product.description}
                  </Text>

                  <View style={styles.priceRow}>
                    <Text style={styles.productPrice}>
                      ₹{product.price.toLocaleString("en-IN")}
                    </Text>
                    <Text style={styles.productUnit}>/{product.unit}</Text>
                  </View>

                  <Pressable
                    style={[
                      styles.addButton,
                      added && styles.addedButton,
                    ]}
                    onPress={() => toggleCart(product.id)}
                  >
                    <Ionicons
                      name={added ? "checkmark" : "add"}
                      size={16}
                      color={added ? COLORS.primary : "#FFFFFF"}
                    />
                    <Text
                      style={[
                        styles.addButtonText,
                        added && styles.addedButtonText,
                      ]}
                    >
                      {added ? "Added" : "Add to Cart"}
                    </Text>
                  </Pressable>
                </View>
              </View>
            );
          })}
        </View>

        {filteredProducts.length === 0 && (
          <View style={styles.emptyState}>
            <Ionicons name="search-outline" size={35} color={COLORS.muted} />
            <Text style={styles.emptyTitle}>No products found</Text>
            <Text style={styles.emptyDescription}>
              Try searching with another keyword.
            </Text>
          </View>
        )}

        {/* Cart Summary */}
        {cart.length > 0 && (
          <View style={styles.cartSummary}>
            <View>
              <Text style={styles.cartSummaryTitle}>
                {cart.length} item(s) added
              </Text>
              <Text style={styles.cartSummarySubtitle}>
                Products selected in your cart
              </Text>
            </View>
            <Pressable
              style={styles.cartClearButton}
              onPress={() => setCart([])}
            >
              <Text style={styles.cartClearText}>Clear Cart</Text>
            </Pressable>
          </View>
        )}

        {/* Footer */}
        <View style={styles.footerCard}>
          <Ionicons name="information-circle-outline" size={22} color="#2874C8" />
          <Text style={styles.footerText}>
            Product listings and prices are illustrative. Online ordering
            and payment are not connected yet.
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
  cartButton: { width: 43, height: 43, borderRadius: 14, backgroundColor: COLORS.greenBg, justifyContent: "center", alignItems: "center" },
  cartBadge: { position: "absolute", top: -4, right: -4, width: 17, height: 17, borderRadius: 9, backgroundColor: "#E45D4E", alignItems: "center", justifyContent: "center" },
  cartBadgeText: { fontSize: 9, fontWeight: "900", color: "#FFFFFF" },

  heroCard: { backgroundColor: "#E5F4E8", borderRadius: 20, padding: 19, flexDirection: "row", alignItems: "center", marginBottom: 20 },
  heroContent: { flex: 1 },
  heroEyebrow: { fontSize: 9, fontWeight: "900", letterSpacing: 1.2, color: COLORS.primary, marginBottom: 8 },
  heroTitle: { fontSize: 21, lineHeight: 27, fontWeight: "900", color: "#1C492D" },
  heroDescription: { fontSize: 11, lineHeight: 17, color: "#597461", marginTop: 7 },
  heroTag: { flexDirection: "row", alignItems: "center", gap: 5, marginTop: 12 },
  heroTagText: { fontSize: 10, fontWeight: "800", color: COLORS.primary },
  heroIcon: { width: 58, height: 58, borderRadius: 18, backgroundColor: "#FFFFFF", alignItems: "center", justifyContent: "center", marginLeft: 8 },

  searchBox: { height: 52, flexDirection: "row", alignItems: "center", gap: 10, backgroundColor: COLORS.white, borderRadius: 14, paddingHorizontal: 14, borderWidth: 1, borderColor: COLORS.border, marginBottom: 24 },
  searchInput: { flex: 1, fontSize: 11, color: COLORS.text },

  sectionHeader: { marginBottom: 14 },
  sectionTitle: { fontSize: 17, fontWeight: "900", color: COLORS.text },
  sectionSubtitle: { fontSize: 10, color: COLORS.muted, marginTop: 5 },

  categoryList: { gap: 9, paddingBottom: 25 },
  categoryItem: { flexDirection: "row", alignItems: "center", gap: 7, paddingHorizontal: 14, paddingVertical: 11, borderRadius: 12, backgroundColor: COLORS.white, borderWidth: 1, borderColor: COLORS.border },
  activeCategory: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  categoryText: { fontSize: 10, fontWeight: "800", color: COLORS.text },
  activeCategoryText: { color: "#FFFFFF" },

  productGrid: { flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between", rowGap: 14 },
  productCard: { width: "48.2%", backgroundColor: COLORS.white, borderRadius: 17, overflow: "hidden", borderWidth: 1, borderColor: COLORS.border },
  productImageContainer: { height: 125, backgroundColor: "#E7EEE8" },
  productImage: { width: "100%", height: "100%" },
  productCategoryBadge: { position: "absolute", top: 9, left: 9, backgroundColor: "#FFFFFF", paddingHorizontal: 9, paddingVertical: 5, borderRadius: 8 },
  productCategoryText: { fontSize: 9, fontWeight: "800", color: COLORS.primary },
  productInfo: { padding: 11 },
  productName: { fontSize: 11, fontWeight: "900", color: COLORS.text, minHeight: 30 },
  productDescription: { fontSize: 9, lineHeight: 14, color: COLORS.muted, marginTop: 5, minHeight: 28 },
  priceRow: { flexDirection: "row", alignItems: "baseline", marginTop: 10 },
  productPrice: { fontSize: 15, fontWeight: "900", color: COLORS.primary },
  productUnit: { fontSize: 9, color: COLORS.muted, marginLeft: 3 },
  addButton: { height: 36, backgroundColor: COLORS.primary, borderRadius: 10, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 5, marginTop: 11 },
  addButtonText: { fontSize: 10, fontWeight: "900", color: "#FFFFFF" },
  addedButton: { backgroundColor: COLORS.greenBg },
  addedButtonText: { color: COLORS.primary },

  emptyState: { alignItems: "center", backgroundColor: COLORS.white, borderRadius: 17, padding: 30 },
  emptyTitle: { fontSize: 14, fontWeight: "800", color: COLORS.text, marginTop: 12 },
  emptyDescription: { fontSize: 10, color: COLORS.muted, marginTop: 5 },

  cartSummary: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", backgroundColor: COLORS.greenBg, borderRadius: 15, padding: 15, marginTop: 20 },
  cartSummaryTitle: { fontSize: 12, fontWeight: "900", color: COLORS.primary },
  cartSummarySubtitle: { fontSize: 10, color: "#597461", marginTop: 4 },
  cartClearButton: { paddingHorizontal: 12, paddingVertical: 9, backgroundColor: "#FFFFFF", borderRadius: 9 },
  cartClearText: { fontSize: 10, fontWeight: "800", color: COLORS.primary },

  footerCard: { flexDirection: "row", alignItems: "center", gap: 10, backgroundColor: COLORS.blueBg, padding: 14, borderRadius: 14, marginTop: 20 },
  footerText: { flex: 1, fontSize: 10, lineHeight: 16, color: "#567493" },
});
