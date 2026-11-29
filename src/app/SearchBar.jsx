
import React, { useState } from "react";
import {
  View,
  TextInput,
  Pressable,
  StyleSheet,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

const COLORS = {
  primary: "#245C3A",
  white: "#FFFFFF",
  muted: "#8A968C",
  border: "#E7ECE5",
};

export default function SearchBar({
  value,
  onChangeText,
  placeholder = "Search crop name...",
  onSubmitEditing,
  autoFocus = false,
}) {
  const [internalValue, setInternalValue] = useState("");

  const searchValue =
    value !== undefined ? value : internalValue;

  const handleChange = (text) => {
    if (onChangeText) {
      onChangeText(text);
    } else {
      setInternalValue(text);
    }
  };

  return (
    <View style={styles.container}>
      <Ionicons
        name="search-outline"
        size={22}
        color={COLORS.muted}
      />

      <TextInput
        style={styles.input}
        value={searchValue}
        onChangeText={handleChange}
        placeholder={placeholder}
        placeholderTextColor={COLORS.muted}
        returnKeyType="search"
        autoCapitalize="none"
        autoCorrect={false}
        autoFocus={autoFocus}
        onSubmitEditing={onSubmitEditing}
        underlineColorAndroid="transparent"
        accessibilityLabel="Search"
      />

      {searchValue.length > 0 && (
        <Pressable
          onPress={() => handleChange("")}
          style={styles.clearButton}
          accessibilityRole="button"
          accessibilityLabel="Clear search"
        >
          <Ionicons
            name="close-circle"
            size={19}
            color={COLORS.muted}
          />
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 53,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 14,
    paddingHorizontal: 14,
    gap: 10,
  },

  input: {
    flex: 1,
    height: "100%",
    fontSize: 13,
    color: COLORS.primary,
    paddingVertical: 0,
    paddingHorizontal: 0,
    borderWidth: 0,
    borderColor: "transparent",
    backgroundColor: "transparent",
    outlineStyle: "none",
    boxShadow: "none",
  },

  clearButton: {
    width: 28,
    height: 35,
    alignItems: "center",
    justifyContent: "center",
  },
});
