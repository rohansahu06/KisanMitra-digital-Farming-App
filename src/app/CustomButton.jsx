
import React from "react";
import {
  Pressable,
  Text,
  StyleSheet,
  ActivityIndicator,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

const COLORS = {
  primary: "#176B45",
  primaryDark: "#105436",
  white: "#FFFFFF",
  text: "#172B22",
  muted: "#738078",
  border: "#DCE5DD",
  light: "#EAF4ED",
};

export default function CustomButton({
  title,
  onPress,
  variant = "primary",
  size = "large",
  loading = false,
  disabled = false,
  fullWidth = true,
  icon,
  iconPosition = "left",
  style,
  textStyle,
}) {
  const isDisabled = disabled || loading;
  const isPrimary = variant === "primary";
  const isSecondary = variant === "secondary";
  const isOutline = variant === "outline";

  const textColor = isPrimary
    ? COLORS.white
    : COLORS.primary;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={title}
      accessibilityState={{
        disabled: isDisabled,
        busy: loading,
      }}
      disabled={isDisabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        styles[size],
        isPrimary && styles.primary,
        isSecondary && styles.secondary,
        isOutline && styles.outline,
        fullWidth && styles.fullWidth,
        pressed && !isDisabled && styles.pressed,
        isDisabled && styles.disabled,
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator
          size="small"
          color={textColor}
        />
      ) : (
        <>
          {icon && iconPosition === "left" && (
            <Ionicons
              name={icon}
              size={19}
              color={textColor}
            />
          )}

          <Text
            style={[
              styles.text,
              { color: textColor },
              textStyle,
            ]}
          >
            {title}
          </Text>

          {icon && iconPosition === "right" && (
            <Ionicons
              name={icon}
              size={19}
              color={textColor}
            />
          )}
        </>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    borderRadius: 12,
    borderWidth: 1,
  },

  large: {
    minHeight: 52,
    paddingHorizontal: 22,
  },

  medium: {
    minHeight: 44,
    paddingHorizontal: 18,
  },

  small: {
    minHeight: 36,
    paddingHorizontal: 14,
  },

  primary: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },

  secondary: {
    backgroundColor: COLORS.light,
    borderColor: COLORS.light,
  },

  outline: {
    backgroundColor: COLORS.white,
    borderColor: COLORS.border,
  },

  fullWidth: {
    width: "100%",
  },

  text: {
    fontSize: 15,
    fontWeight: "700",
    letterSpacing: 0.2,
  },

  pressed: {
    opacity: 0.82,
    transform: [{ scale: 0.985 }],
  },

  disabled: {
    opacity: 0.5,
  },
});
