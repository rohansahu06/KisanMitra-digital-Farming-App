
import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Pressable,
  Image,
  Alert,
  StatusBar,
} from "react-native";
import * as ImagePicker from "expo-image-picker";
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

const problems = [
  { label: "Yellow Leaves", icon: "leaf-outline", color: "#D49A25", bg: "#FFF7D9" },
  { label: "Leaf Spots", icon: "radio-button-on-outline", color: "#2874C8", bg: "#E8F2FF" },
  { label: "Insects", icon: "bug-outline", color: "#D97732", bg: "#FFF1E5" },
  { label: "Poor Growth", icon: "trending-down-outline", color: "#7656C8", bg: "#F1ECFF" },
];

export default function DiagnosisScreen() {
  const router = useRouter();
  const [image, setImage] = useState<string | null>(null);
  const [selectedProblem, setSelectedProblem] = useState("");

  const pickImage = async () => {
    try {
      const permission =
        await ImagePicker.requestMediaLibraryPermissionsAsync();

      if (!permission.granted) {
        Alert.alert(
          "Permission Required",
          "Please allow photo library access to select a crop image."
        );
        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ["images"],
        allowsEditing: true,
        aspect: [4, 3],
        quality: 0.8,
      });

      if (!result.canceled && result.assets.length > 0) {
        setImage(result.assets[0].uri);
      }
    } catch {
      Alert.alert("Unable to Open Gallery", "Please try again.");
    }
  };

  const takePhoto = async () => {
    try {
      const permission =
        await ImagePicker.requestCameraPermissionsAsync();

      if (!permission.granted) {
        Alert.alert(
          "Permission Required",
          "Please allow camera access to photograph your crop."
        );
        return;
      }

      const result = await ImagePicker.launchCameraAsync({
        allowsEditing: true,
        aspect: [4, 3],
        quality: 0.8,
      });

      if (!result.canceled && result.assets.length > 0) {
        setImage(result.assets[0].uri);
      }
    } catch {
      Alert.alert("Camera Unavailable", "Please try again.");
    }
  };

  const continueToExpert = () => {
    if (!image || !selectedProblem) {
      Alert.alert(
        "Information Required",
        "Please select a crop photo and identify the visible problem."
      );
      return;
    }

    router.push("/expert");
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
          <Pressable
            style={styles.backButton}
            onPress={() => {
              if (router.canGoBack()) {
              router.back();
             } else {
              router.replace("/dashboard");
                   }
            }}
            accessibilityRole="button"
            accessibilityLabel="Go back"
          >
            <Ionicons name="arrow-back" size={21} color={COLORS.text} />
          </Pressable>

          <View style={styles.headerText}>
            <Text style={styles.headerTitle}>Crop Diagnosis</Text>
            <Text style={styles.headerSubtitle}>
              Understand your crop health
            </Text>
          </View>

          <View style={styles.headerIcon}>
            <Ionicons name="leaf-outline" size={23} color={COLORS.primary} />
          </View>
        </View>

        {/* Intro Banner */}
        <View style={styles.introCard}>
          <View style={styles.introContent}>
            <Text style={styles.eyebrow}>CROP HEALTH ASSISTANT</Text>
            <Text style={styles.introTitle}>
              Let's understand what's happening to your crop.
            </Text>
            <Text style={styles.introDescription}>
              Share a clear photo and select the problem you have noticed.
            </Text>
          </View>

          <View style={styles.introIcon}>
            <Ionicons name="scan-outline" size={35} color="#267A48" />
          </View>
        </View>

        {/* Step 1 */}
        <View style={styles.sectionHeader}>
          <View style={styles.stepNumber}>
            <Text style={styles.stepNumberText}>01</Text>
          </View>
          <View>
            <Text style={styles.sectionTitle}>Upload Crop Photo</Text>
            <Text style={styles.sectionSubtitle}>
              Take a clear photo of the affected plant
            </Text>
          </View>
        </View>

        <View style={styles.uploadCard}>
          {image ? (
            <View style={styles.previewContainer}>
              <Image source={{ uri: image }} style={styles.previewImage} />

              <Pressable
                style={styles.removeButton}
                onPress={() => setImage(null)}
                accessibilityRole="button"
                accessibilityLabel="Remove selected photo"
              >
                <Ionicons name="close" size={18} color="#FFFFFF" />
              </Pressable>

              <View style={styles.imageBadge}>
                <Ionicons name="checkmark-circle" size={15} color="#267A48" />
                <Text style={styles.imageBadgeText}>Photo selected</Text>
              </View>
            </View>
          ) : (
            <View style={styles.uploadPlaceholder}>
              <View style={styles.uploadIcon}>
                <Ionicons
                  name="cloud-upload-outline"
                  size={34}
                  color={COLORS.primary}
                />
              </View>

              <Text style={styles.uploadTitle}>Upload crop image</Text>
              <Text style={styles.uploadDescription}>
                JPG or PNG · Choose a clear, well-lit photo
              </Text>

              <View style={styles.uploadActions}>
                <Pressable
                  style={styles.galleryButton}
                  onPress={pickImage}
                  accessibilityRole="button"
                >
                  <Ionicons
                    name="images-outline"
                    size={17}
                    color="#FFFFFF"
                  />
                  <Text style={styles.galleryButtonText}>Gallery</Text>
                </Pressable>

                <Pressable
                  style={styles.cameraButton}
                  onPress={takePhoto}
                  accessibilityRole="button"
                >
                  <Ionicons
                    name="camera-outline"
                    size={17}
                    color={COLORS.primary}
                  />
                  <Text style={styles.cameraButtonText}>Take Photo</Text>
                </Pressable>
              </View>
            </View>
          )}
        </View>

        {/* Step 2 */}
        <View style={styles.sectionHeader}>
          <View style={styles.stepNumber}>
            <Text style={styles.stepNumberText}>02</Text>
          </View>
          <View>
            <Text style={styles.sectionTitle}>Select Crop Problem</Text>
            <Text style={styles.sectionSubtitle}>
              What changes have you noticed?
            </Text>
          </View>
        </View>

        <View style={styles.problemGrid}>
          {problems.map((item) => {
            const isSelected = selectedProblem === item.label;

            return (
              <Pressable
                key={item.label}
                style={[
                  styles.problemCard,
                  isSelected && styles.selectedProblemCard,
                ]}
                onPress={() => setSelectedProblem(item.label)}
                accessibilityRole="button"
                accessibilityState={{ selected: isSelected }}
              >
                <View
                  style={[
                    styles.problemIcon,
                    { backgroundColor: item.bg },
                  ]}
                >
                  <Ionicons
                    name={item.icon as any}
                    size={23}
                    color={item.color}
                  />
                </View>

                <Text style={styles.problemLabel}>{item.label}</Text>

                {isSelected && (
                  <Ionicons
                    name="checkmark-circle"
                    size={17}
                    color={COLORS.primary}
                    style={styles.selectedCheck}
                  />
                )}
              </Pressable>
            );
          })}
        </View>

        {/* Tips */}
        <View style={styles.tipsCard}>
          <View style={styles.tipsIcon}>
            <Ionicons name="bulb-outline" size={22} color="#B7791F" />
          </View>

          <View style={styles.tipsContent}>
            <Text style={styles.tipsTitle}>Photo Tips</Text>
            <Text style={styles.tipsText}>
              Capture the affected leaves or plant parts in natural light.
              Keep the subject clear and avoid blurry images.
            </Text>
          </View>
        </View>

        {/* Continue */}
        <Pressable
          style={({ pressed }) => [
            styles.continueButton,
            (!image || !selectedProblem) && styles.disabledButton,
            pressed && styles.pressed,
          ]}
          onPress={continueToExpert}
          disabled={!image || !selectedProblem}
          accessibilityRole="button"
        >
          <Text style={styles.continueButtonText}>
            Continue to Expert Advice
          </Text>
          <Ionicons name="arrow-forward" size={18} color="#FFFFFF" />
        </Pressable>

        <Text style={styles.footerNote}>
          Your crop photo and selected concern will help you prepare for
          an expert consultation.
        </Text>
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
    marginBottom: 24,
  },

  backButton: {
    height: 43,
    width: 43,
    borderRadius: 14,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: "center",
    justifyContent: "center",
  },

  headerText: {
    flex: 1,
    marginLeft: 13,
  },

  headerTitle: {
    fontSize: 19,
    fontWeight: "900",
    color: COLORS.text,
  },

  headerSubtitle: {
    fontSize: 11,
    color: COLORS.muted,
    marginTop: 4,
  },

  headerIcon: {
    width: 43,
    height: 43,
    borderRadius: 14,
    backgroundColor: COLORS.greenBg,
    justifyContent: "center",
    alignItems: "center",
  },

  introCard: {
    backgroundColor: "#E6F4E9",
    borderRadius: 20,
    padding: 19,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 28,
  },

  introContent: {
    flex: 1,
  },

  eyebrow: {
    fontSize: 9,
    fontWeight: "900",
    letterSpacing: 1.1,
    color: COLORS.primary,
    marginBottom: 9,
  },

  introTitle: {
    fontSize: 19,
    lineHeight: 25,
    fontWeight: "900",
    color: "#1C492D",
  },

  introDescription: {
    fontSize: 11,
    lineHeight: 17,
    color: "#597461",
    marginTop: 7,
  },

  introIcon: {
    height: 57,
    width: 57,
    borderRadius: 18,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
    marginLeft: 9,
  },

  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 15,
    gap: 11,
  },

  stepNumber: {
    width: 35,
    height: 35,
    borderRadius: 12,
    backgroundColor: COLORS.greenBg,
    alignItems: "center",
    justifyContent: "center",
  },

  stepNumberText: {
    fontSize: 11,
    fontWeight: "900",
    color: COLORS.primary,
  },

  sectionTitle: {
    fontSize: 15,
    fontWeight: "900",
    color: COLORS.text,
  },

  sectionSubtitle: {
    fontSize: 10,
    color: COLORS.muted,
    marginTop: 4,
  },

  uploadCard: {
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 19,
    padding: 12,
    marginBottom: 28,
  },

  uploadPlaceholder: {
    minHeight: 215,
    borderWidth: 1.5,
    borderColor: "#C8DDCC",
    borderStyle: "dashed",
    borderRadius: 15,
    alignItems: "center",
    justifyContent: "center",
    padding: 17,
  },

  uploadIcon: {
    width: 62,
    height: 62,
    borderRadius: 20,
    backgroundColor: COLORS.greenBg,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },

  uploadTitle: {
    fontSize: 15,
    fontWeight: "900",
    color: COLORS.text,
  },

  uploadDescription: {
    fontSize: 10,
    color: COLORS.muted,
    marginTop: 6,
    textAlign: "center",
  },

  uploadActions: {
    flexDirection: "row",
    gap: 10,
    marginTop: 17,
  },

  galleryButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
    backgroundColor: COLORS.primary,
    borderRadius: 11,
    paddingHorizontal: 17,
    paddingVertical: 11,
  },

  galleryButtonText: {
    color: "#FFFFFF",
    fontSize: 11,
    fontWeight: "800",
  },

  cameraButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
    backgroundColor: COLORS.greenBg,
    borderRadius: 11,
    paddingHorizontal: 15,
    paddingVertical: 11,
  },

  cameraButtonText: {
    color: COLORS.primary,
    fontSize: 11,
    fontWeight: "800",
  },

  previewContainer: {
    height: 225,
    borderRadius: 15,
    overflow: "hidden",
    backgroundColor: "#E8EEE8",
  },

  previewImage: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
  },

  removeButton: {
    position: "absolute",
    top: 10,
    right: 10,
    width: 34,
    height: 34,
    borderRadius: 12,
    backgroundColor: "rgba(30,40,32,0.75)",
    alignItems: "center",
    justifyContent: "center",
  },

  imageBadge: {
    position: "absolute",
    bottom: 10,
    left: 10,
    backgroundColor: "#FFFFFF",
    borderRadius: 10,
    paddingHorizontal: 11,
    paddingVertical: 8,
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },

  imageBadgeText: {
    fontSize: 10,
    fontWeight: "800",
    color: COLORS.primary,
  },

  problemGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    rowGap: 12,
    marginBottom: 23,
  },

  problemCard: {
    width: "48.2%",
    minHeight: 112,
    padding: 13,
    borderRadius: 16,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  selectedProblemCard: {
    borderColor: COLORS.primary,
    borderWidth: 1.7,
    backgroundColor: "#F2FAF3",
  },

  problemIcon: {
    width: 39,
    height: 39,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 10,
  },

  problemLabel: {
    fontSize: 11,
    fontWeight: "800",
    color: COLORS.text,
  },

  selectedCheck: {
    position: "absolute",
    top: 12,
    right: 11,
  },

  tipsCard: {
    flexDirection: "row",
    backgroundColor: "#FFF7E4",
    borderRadius: 16,
    padding: 15,
    borderWidth: 1,
    borderColor: "#F3E9C9",
    marginBottom: 23,
  },

  tipsIcon: {
    width: 40,
    height: 40,
    borderRadius: 13,
    backgroundColor: "#FFF0C3",
    alignItems: "center",
    justifyContent: "center",
  },

  tipsContent: {
    flex: 1,
    marginLeft: 12,
  },

  tipsTitle: {
    fontSize: 12,
    fontWeight: "900",
    color: "#79591F",
  },

  tipsText: {
    fontSize: 10,
    lineHeight: 16,
    color: "#8A7448",
    marginTop: 5,
  },

  continueButton: {
    minHeight: 53,
    backgroundColor: COLORS.primary,
    borderRadius: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
  },

  disabledButton: {
    backgroundColor: "#A9BBAE",
  },

  continueButtonText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "900",
  },

  footerNote: {
    textAlign: "center",
    fontSize: 10,
    lineHeight: 16,
    color: COLORS.muted,
    marginTop: 13,
    paddingHorizontal: 12,
  },

  pressed: {
    opacity: 0.82,
  },
});
