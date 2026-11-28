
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
  primary: "#176B45",
  text: "#172B22",
  secondary: "#78847B",
  background: "#FFFFFF",
  border: "#E8EDE8",
  success: "#168653",
  warning: "#C58B26",
  danger: "#C74747",
  lightGreen: "#EAF4ED",
};

export default function CropCard({
  cropName,
  variety,
  image,
  progress = 0,
  status = "Healthy",
  plantedDate,
  onPress,
}) {
  const normalizedProgress = Math.min(
    100,
    Math.max(0, Number(progress) || 0)
  );

  const statusColors = {
    Healthy: {
      color: COLORS.success,
      background: "#E9F6EF",
      icon: "checkmark-circle",
    },
    Attention: {
      color: COLORS.warning,
      background: "#FFF5E5",
      icon: "alert-circle",
    },
    Critical: {
      color: COLORS.danger,
      background: "#FCECEC",
      icon: "alert-circle",
    },
  };

  const currentStatus =
    statusColors[status] || statusColors.Healthy;

  return (
    <Pressable
      onPress={onPress}
      disabled={!onPress}
      accessibilityRole={onPress ? "button" : undefined}
      accessibilityLabel={`${cropName}, ${status}, ${normalizedProgress}% growth`}
      style={({ pressed }) => [
        styles.card,
        pressed && styles.pressed,
      ]}
    >
      <View style={styles.imageContainer}>
        {image ? (
          <Image
            source={{ uri: image }}
            style={styles.image}
            resizeMode="cover"
            accessibilityLabel={`${cropName} crop`}
          />
        ) : (
          <View style={styles.imageFallback}>
            <Ionicons
              name="leaf-outline"
              size={32}
              color={COLORS.primary}
            />
          </View>
        )}

        <View
          style={[
            styles.statusBadge,
            { backgroundColor: currentStatus.background },
          ]}
        >
          <Ionicons
            name={currentStatus.icon}
            size={13}
            color={currentStatus.color}
          />
          <Text
            style={[
              styles.statusText,
              { color: currentStatus.color },
            ]}
          >
            {status}
          </Text>
        </View>
      </View>

      <View style={styles.content}>
        <View style={styles.titleRow}>
          <View style={styles.titleContainer}>
            <Text style={styles.cropName} numberOfLines={1}>
              {cropName}
            </Text>

            <Text style={styles.variety} numberOfLines={1}>
              {variety}
            </Text>
          </View>

          {onPress && (
            <Ionicons
              name="chevron-forward"
              size={19}
              color={COLORS.secondary}
            />
          )}
        </View>

        <View style={styles.progressHeader}>
          <Text style={styles.progressLabel}>
            Growth Progress
          </Text>

          <Text style={styles.progressValue}>
            {normalizedProgress}%
          </Text>
        </View>

        <View
          style={styles.progressTrack}
          accessibilityRole="progressbar"
          accessibilityValue={{
            min: 0,
            max: 100,
            now: normalizedProgress,
          }}
        >
          <View
            style={[
              styles.progressFill,
              { width: `${normalizedProgress}%` },
            ]}
          />
        </View>

        {plantedDate && (
          <View style={styles.dateRow}>
            <Ionicons
              name="calendar-outline"
              size={15}
              color={COLORS.secondary}
            />
            <Text style={styles.dateText}>
              Planted: {plantedDate}
            </Text>
          </View>
        )}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.background,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: COLORS.border,
    overflow: "hidden",
    width: "100%",
  },

  imageContainer: {
    height: 155,
    width: "100%",
    backgroundColor: COLORS.lightGreen,
    position: "relative",
  },

  image: {
    width: "100%",
    height: "100%",
  },

  imageFallback: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  statusBadge: {
    position: "absolute",
    top: 12,
    right: 12,
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: 20,
  },

  statusText: {
    fontSize: 11,
    fontWeight: "700",
  },

  content: {
    padding: 15,
    gap: 13,
  },

  titleRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  titleContainer: {
    flex: 1,
    gap: 4,
  },

  cropName: {
    fontSize: 17,
    fontWeight: "800",
    color: COLORS.text,
  },

  variety: {
    fontSize: 12,
    color: COLORS.secondary,
  },

  progressHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  progressLabel: {
    fontSize: 12,
    color: COLORS.secondary,
    fontWeight: "600",
  },

  progressValue: {
    fontSize: 13,
    color: COLORS.primary,
    fontWeight: "800",
  },

  progressTrack: {
    height: 7,
    borderRadius: 10,
    backgroundColor: "#E9EEE9",
    overflow: "hidden",
  },

  progressFill: {
    height: "100%",
    borderRadius: 10,
    backgroundColor: COLORS.primary,
  },

  dateRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
  },

  dateText: {
    fontSize: 11,
    color: COLORS.secondary,
  },

  pressed: {
    opacity: 0.88,
  },
});
