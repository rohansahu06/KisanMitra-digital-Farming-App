
import React from "react";
import {
  View,
  Text,
  Image,
  Pressable,
  StyleSheet,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

const COLORS = {
  primary: "#245C3A",
  text: "#18271D",
  muted: "#78847A",
  white: "#FFFFFF",
  border: "#E7ECE5",
  lightGreen: "#EAF2E9",
  orange: "#E99A48",
  red: "#D95D50",
};

export default function ProductCard({
  name,
  category,
  price,
  originalPrice,
  rating,
  reviews,
  image,
  discount,
  unit,
  onPress,
  onAddToCart,
  buttonText = "Add to Cart",
}) {
  return (
    <View style={styles.card}>
      <Pressable
        onPress={onPress}
        disabled={!onPress}
        accessibilityRole={onPress ? "button" : undefined}
        accessibilityLabel={name}
      >
        <View style={styles.imageContainer}>
          {image ? (
            <Image
              source={{ uri: image }}
              style={styles.image}
              resizeMode="cover"
            />
          ) : (
            <View style={styles.imagePlaceholder}>
              <Ionicons
                name="leaf-outline"
                size={35}
                color={COLORS.primary}
              />
            </View>
          )}

          {discount ? (
            <View style={styles.discountBadge}>
              <Text style={styles.discountText}>{discount}</Text>
            </View>
          ) : null}

          <View style={styles.categoryBadge}>
            <Text style={styles.categoryText}>
              {category || "Agriculture"}
            </Text>
          </View>
        </View>
      </Pressable>

      <View style={styles.details}>
        <Text style={styles.name} numberOfLines={2}>
          {name}
        </Text>

        <View style={styles.ratingRow}>
          <Ionicons name="star" size={13} color="#E8A33E" />

          <Text style={styles.rating}>
            {rating || "New"}
          </Text>

          {reviews ? (
            <Text style={styles.reviews}>({reviews} reviews)</Text>
          ) : null}
        </View>

        <View style={styles.priceRow}>
          <View style={styles.priceContainer}>
            <Text style={styles.price}>₹{price}</Text>

            {unit ? (
              <Text style={styles.unit}> / {unit}</Text>
            ) : null}
          </View>

          {originalPrice ? (
            <Text style={styles.originalPrice}>
              ₹{originalPrice}
            </Text>
          ) : null}
        </View>

        <Pressable
          style={({ pressed }) => [
            styles.addButton,
            pressed && styles.pressed,
          ]}
          onPress={onAddToCart}
          disabled={!onAddToCart}
          accessibilityRole="button"
          accessibilityLabel={`Add ${name} to cart`}
        >
          <Ionicons
            name="cart-outline"
            size={17}
            color={COLORS.white}
          />

          <Text style={styles.addButtonText}>
            {buttonText}
          </Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: "100%",
    backgroundColor: COLORS.white,
    borderRadius: 17,
    borderWidth: 1,
    borderColor: COLORS.border,
    overflow: "hidden",
  },

  imageContainer: {
    height: 145,
    backgroundColor: COLORS.lightGreen,
    position: "relative",
  },

  image: {
    width: "100%",
    height: "100%",
  },

  imagePlaceholder: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },

  discountBadge: {
    position: "absolute",
    top: 10,
    left: 10,
    backgroundColor: COLORS.red,
    borderRadius: 7,
    paddingHorizontal: 9,
    paddingVertical: 5,
  },

  discountText: {
    fontSize: 9,
    fontWeight: "800",
    color: COLORS.white,
  },

  categoryBadge: {
    position: "absolute",
    bottom: 9,
    left: 9,
    backgroundColor: "rgba(255,255,255,0.94)",
    borderRadius: 7,
    paddingHorizontal: 8,
    paddingVertical: 5,
  },

  categoryText: {
    fontSize: 9,
    fontWeight: "700",
    color: COLORS.primary,
  },

  details: {
    padding: 12,
  },

  name: {
    fontSize: 13,
    lineHeight: 19,
    fontWeight: "800",
    color: COLORS.text,
    minHeight: 38,
  },

  ratingRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    marginTop: 7,
  },

  rating: {
    fontSize: 10,
    fontWeight: "800",
    color: COLORS.text,
  },

  reviews: {
    fontSize: 9,
    color: COLORS.muted,
  },

  priceRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 11,
    marginBottom: 12,
  },

  priceContainer: {
    flexDirection: "row",
    alignItems: "baseline",
    flexShrink: 1,
  },

  price: {
    fontSize: 17,
    fontWeight: "900",
    color: COLORS.primary,
  },

  unit: {
    fontSize: 9,
    color: COLORS.muted,
  },

  originalPrice: {
    fontSize: 10,
    color: COLORS.muted,
    textDecorationLine: "line-through",
  },

  addButton: {
    height: 39,
    backgroundColor: COLORS.primary,
    borderRadius: 10,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 7,
  },

  addButtonText: {
    fontSize: 11,
    fontWeight: "800",
    color: COLORS.white,
  },

  pressed: {
    opacity: 0.75,
  },
});
