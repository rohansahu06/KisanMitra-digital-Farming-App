
import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Pressable,
  TextInput,
  Alert,
  StatusBar,
  ActivityIndicator,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";

const API_BASE_URL = (process.env.EXPO_PUBLIC_API_URL ?? "").replace(/\/+$/, "");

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

const topics = [
  "Crop Disease",
  "Soil Health",
  "Pest Control",
  "Fertilizers",
  "Irrigation",
  "Other",
];

const services = [
  {
    title: "Crop Guidance",
    description: "Get guidance about crop health and cultivation.",
    icon: "leaf-outline",
    color: "#267A48",
    bg: COLORS.greenBg,
  },
  {
    title: "Soil Consultation",
    description: "Understand soil quality and nutrient requirements.",
    icon: "earth-outline",
    color: "#2874C8",
    bg: COLORS.blueBg,
  },
  {
    title: "Pest Management",
    description: "Learn about responsible pest management practices.",
    icon: "bug-outline",
    color: "#D97732",
    bg: COLORS.orangeBg,
  },
];

export default function ExpertScreen() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [topic, setTopic] = useState("");
  const [message, setMessage] = useState("");

  const [loading, setLoading] = useState(false);
  const [aiAnswer, setAiAnswer] = useState("");

  const submitRequest = async () => {
    if (!name.trim() || !phone.trim() || !topic || !message.trim()) {
      Alert.alert(
        "Incomplete Details",
        "Please fill in all fields before submitting."
      );
      return;
    }

    if (!/^[6-9]\d{9}$/.test(phone.trim())) {
      Alert.alert(
        "Invalid Phone Number",
        "Please enter a valid 10-digit Indian mobile number."
      );
      return;
    }

    if (!API_BASE_URL) {
      Alert.alert(
        "Configuration Error",
        "API URL is missing. Please configure EXPO_PUBLIC_API_URL in your .env file."
      );
      return;
    }

    try {
      setLoading(true);
      setAiAnswer("");

      const response = await fetch(`${API_BASE_URL}/api/advice/ask`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          topic,
          message: message.trim(),
          language: "Hindi",
        }),
      });

      const result = await response.json().catch(() => null);

      if (!response.ok || !result?.success) {
        throw new Error(
          result?.message || `Request failed (${response.status}). Please try again.`
        );
      }

      const answer = result?.data?.answer;

      if (typeof answer !== "string" || !answer.trim()) {
        throw new Error("AI response was empty. Please try again.");
      }

      setAiAnswer(answer.trim());

      Alert.alert(
        "Success",
        "AI farming advice generated successfully."
      );
    } catch (error) {
      const errorMessage =
        error instanceof Error
          ? error.message
          : "Unable to connect to the server. Please try again.";

      Alert.alert("Request Failed", errorMessage);
    } finally {
      setLoading(false);
    }
  };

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
          <Pressable style={styles.backButton} onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={21} color={COLORS.text} />
          </Pressable>

          <View style={styles.headerText}>
            <Text style={styles.headerTitle}>Expert Advice</Text>
            <Text style={styles.headerSubtitle}>
              Agricultural consultation
            </Text>
          </View>

          <View style={styles.headerIcon}>
            <Ionicons name="people-outline" size={23} color={COLORS.primary} />
          </View>
        </View>

        {/* Hero */}
        <View style={styles.heroCard}>
          <View style={styles.heroContent}>
            <View style={styles.heroTag}>
              <Ionicons
                name="shield-checkmark-outline"
                size={13}
                color={COLORS.primary}
              />
              <Text style={styles.heroTagText}>FARMER SUPPORT</Text>
            </View>

            <Text style={styles.heroTitle}>
              Expert guidance for better farming.
            </Text>

            <Text style={styles.heroDescription}>
              Get help with crop management, soil health and farming challenges.
            </Text>
          </View>

          <View style={styles.heroIcon}>
            <Ionicons
              name="chatbubbles-outline"
              size={35}
              color={COLORS.primary}
            />
          </View>
        </View>

        {/* Services */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Areas of Support</Text>
          <Text style={styles.sectionSubtitle}>
            Choose the guidance you need
          </Text>
        </View>

        {services.map((service) => (
          <View key={service.title} style={styles.serviceCard}>
            <View
              style={[styles.serviceIcon, { backgroundColor: service.bg }]}
            >
              <Ionicons
                name={service.icon as any}
                size={24}
                color={service.color}
              />
            </View>

            <View style={styles.serviceContent}>
              <Text style={styles.serviceTitle}>{service.title}</Text>
              <Text style={styles.serviceDescription}>
                {service.description}
              </Text>
            </View>

            <Ionicons
              name="chevron-forward"
              size={18}
              color={COLORS.muted}
            />
          </View>
        ))}

        {/* Consultation Form */}
        <View style={styles.formHeader}>
          <View>
            <Text style={styles.sectionTitle}>Request Consultation</Text>
            <Text style={styles.sectionSubtitle}>
              Tell us about your farming concern
            </Text>
          </View>

          <View style={styles.formIcon}>
            <Ionicons
              name="document-text-outline"
              size={21}
              color={COLORS.primary}
            />
          </View>
        </View>

        <View style={styles.formCard}>
          <Text style={styles.inputLabel}>Full Name</Text>
          <View style={styles.inputContainer}>
            <Ionicons name="person-outline" size={18} color={COLORS.muted} />
            <TextInput
              style={styles.input}
              placeholder="Enter your full name"
              placeholderTextColor="#9AA69D"
              value={name}
              onChangeText={setName}
              maxLength={80}
              autoCapitalize="words"
            />
          </View>

          <Text style={styles.inputLabel}>Mobile Number</Text>
          <View style={styles.inputContainer}>
            <Ionicons name="call-outline" size={18} color={COLORS.muted} />
            <Text style={styles.countryCode}>+91</Text>
            <TextInput
              style={styles.input}
              placeholder="10-digit mobile number"
              placeholderTextColor="#9AA69D"
              value={phone}
              onChangeText={(value) =>
                setPhone(value.replace(/[^0-9]/g, "").slice(0, 10))
              }
              keyboardType="phone-pad"
              maxLength={10}
            />
          </View>

          <Text style={styles.inputLabel}>Select Concern</Text>
          <View style={styles.topicGrid}>
            {topics.map((item) => {
              const active = topic === item;

              return (
                <Pressable
                  key={item}
                  onPress={() => setTopic(item)}
                  style={[
                    styles.topicButton,
                    active && styles.activeTopic,
                  ]}
                  accessibilityRole="button"
                  accessibilityState={{ selected: active }}
                >
                  <Text
                    style={[
                      styles.topicText,
                      active && styles.activeTopicText,
                    ]}
                  >
                    {item}
                  </Text>
                </Pressable>
              );
            })}
          </View>

          <Text style={styles.inputLabel}>Describe Your Problem</Text>
          <TextInput
            style={styles.messageInput}
            placeholder="Describe your crop or farming concern..."
            placeholderTextColor="#9AA69D"
            multiline
            numberOfLines={5}
            textAlignVertical="top"
            value={message}
            onChangeText={setMessage}
            maxLength={1000}
          />

          <Text style={styles.characterCount}>
            {message.length}/1000 characters
          </Text>

          <Pressable
            style={({ pressed }) => [
              styles.submitButton,
              pressed && !loading && styles.pressed,
              loading && styles.disabledButton,
            ]}
            onPress={submitRequest}
            disabled={loading}
            accessibilityRole="button"
          >
            {loading ? (
              <>
                <ActivityIndicator size="small" color="#FFFFFF" />
                <Text style={styles.submitButtonText}>
                  Generating AI Advice...
                </Text>
              </>
            ) : (
              <>
                <Ionicons name="send-outline" size={17} color="#FFFFFF" />
                <Text style={styles.submitButtonText}>
                  Get AI Farming Advice
                </Text>
              </>
            )}
          </Pressable>

          {/* AI Advice Result */}
          {aiAnswer ? (
            <View style={styles.answerCard}>
              <View style={styles.answerHeader}>
                <View style={styles.answerIcon}>
                  <Ionicons
                    name="sparkles"
                    size={20}
                    color={COLORS.primary}
                  />
                </View>
                <View style={styles.answerHeading}>
                  <Text style={styles.answerTitle}>AI Farming Advice</Text>
                  <Text style={styles.answerSubtitle}>
                    Generated for your selected concern
                  </Text>
                </View>
              </View>

              <Text style={styles.answerText}>{aiAnswer}</Text>
            </View>
          ) : null}
        </View>

        {/* Help Banner */}
        <View style={styles.helpCard}>
          <View style={styles.helpIcon}>
            <Ionicons
              name="information-circle-outline"
              size={23}
              color="#2874C8"
            />
          </View>

          <View style={styles.helpContent}>
            <Text style={styles.helpTitle}>Need immediate assistance?</Text>
            <Text style={styles.helpDescription}>
              Submit your concern with accurate details so the appropriate
              support can be arranged.
            </Text>
          </View>
        </View>

        <Text style={styles.footer}>
          Supporting informed decisions for healthier farms.
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: COLORS.background },
  container: { paddingHorizontal: 20, paddingTop: 14, paddingBottom: 35 },

  header: { flexDirection: "row", alignItems: "center", marginBottom: 23 },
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
  headerText: { flex: 1, marginLeft: 13 },
  headerTitle: { fontSize: 19, fontWeight: "900", color: COLORS.text },
  headerSubtitle: { fontSize: 11, color: COLORS.muted, marginTop: 4 },
  headerIcon: {
    width: 43,
    height: 43,
    borderRadius: 14,
    backgroundColor: COLORS.greenBg,
    justifyContent: "center",
    alignItems: "center",
  },

  heroCard: {
    backgroundColor: "#E6F4E9",
    borderRadius: 20,
    padding: 19,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 26,
  },
  heroContent: { flex: 1 },
  heroTag: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    alignSelf: "flex-start",
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: 20,
    marginBottom: 12,
  },
  heroTagText: {
    fontSize: 9,
    fontWeight: "900",
    letterSpacing: 1,
    color: COLORS.primary,
  },
  heroTitle: {
    fontSize: 21,
    lineHeight: 27,
    fontWeight: "900",
    color: "#1C492D",
  },
  heroDescription: {
    fontSize: 11,
    lineHeight: 17,
    color: "#597461",
    marginTop: 8,
  },
  heroIcon: {
    width: 58,
    height: 58,
    borderRadius: 18,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
    marginLeft: 8,
  },

  sectionHeader: { marginBottom: 14 },
  sectionTitle: { fontSize: 17, fontWeight: "900", color: COLORS.text },
  sectionSubtitle: { fontSize: 10, color: COLORS.muted, marginTop: 5 },

  serviceCard: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 13,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
  },
  serviceIcon: {
    width: 47,
    height: 47,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  serviceContent: { flex: 1, marginLeft: 12 },
  serviceTitle: { fontSize: 12, fontWeight: "900", color: COLORS.text },
  serviceDescription: {
    fontSize: 10,
    lineHeight: 15,
    color: COLORS.muted,
    marginTop: 5,
  },

  formHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 20,
    marginBottom: 14,
  },
  formIcon: {
    width: 42,
    height: 42,
    borderRadius: 13,
    backgroundColor: COLORS.greenBg,
    alignItems: "center",
    justifyContent: "center",
  },
  formCard: {
    backgroundColor: COLORS.white,
    borderRadius: 19,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 16,
  },

  inputLabel: {
    fontSize: 11,
    fontWeight: "800",
    color: COLORS.text,
    marginTop: 14,
    marginBottom: 8,
  },
  inputContainer: {
    height: 49,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: "#FCFDFC",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    gap: 9,
  },
  input: { flex: 1, fontSize: 12, color: COLORS.text },
  countryCode: {
    fontSize: 12,
    fontWeight: "800",
    color: COLORS.text,
    paddingRight: 8,
    borderRightWidth: 1,
    borderRightColor: COLORS.border,
  },

  topicGrid: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  topicButton: {
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: "#FCFDFC",
  },
  activeTopic: { backgroundColor: COLORS.greenBg, borderColor: COLORS.primary },
  topicText: { fontSize: 10, fontWeight: "700", color: COLORS.muted },
  activeTopicText: { color: COLORS.primary },

  messageInput: {
    minHeight: 110,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: "#FCFDFC",
    padding: 12,
    fontSize: 12,
    color: COLORS.text,
  },
  characterCount: {
    textAlign: "right",
    fontSize: 9,
    color: COLORS.muted,
    marginTop: 6,
  },

  submitButton: {
    height: 51,
    backgroundColor: COLORS.primary,
    borderRadius: 13,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 9,
    marginTop: 19,
  },
  submitButtonText: { fontSize: 11, fontWeight: "900", color: "#FFFFFF" },
  disabledButton: { opacity: 0.7 },

  answerCard: {
    marginTop: 18,
    padding: 15,
    backgroundColor: "#F2FAF3",
    borderRadius: 15,
    borderWidth: 1,
    borderColor: "#D5EBDD",
  },
  answerHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 13,
  },
  answerIcon: {
    width: 39,
    height: 39,
    borderRadius: 12,
    backgroundColor: COLORS.greenBg,
    justifyContent: "center",
    alignItems: "center",
  },
  answerHeading: { flex: 1, marginLeft: 10 },
  answerTitle: {
    fontSize: 13,
    fontWeight: "900",
    color: COLORS.text,
  },
  answerSubtitle: {
    fontSize: 10,
    color: COLORS.muted,
    marginTop: 3,
  },
  answerText: {
    fontSize: 12,
    lineHeight: 21,
    color: COLORS.text,
  },

  helpCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.blueBg,
    padding: 15,
    borderRadius: 16,
    marginTop: 20,
  },
  helpIcon: {
    width: 42,
    height: 42,
    borderRadius: 13,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
  },
  helpContent: { flex: 1, marginLeft: 12 },
  helpTitle: { fontSize: 11, fontWeight: "900", color: "#285B92" },
  helpDescription: {
    fontSize: 10,
    lineHeight: 16,
    color: "#567493",
    marginTop: 5,
  },

  footer: {
    textAlign: "center",
    color: COLORS.muted,
    fontSize: 10,
    marginTop: 23,
  },
  pressed: { opacity: 0.8 },
});
