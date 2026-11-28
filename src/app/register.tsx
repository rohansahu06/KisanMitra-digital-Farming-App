
import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  ScrollView,
  Pressable,
  StyleSheet,
  StatusBar,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";

const GREEN = "#16834A";

export default function RegisterScreen() {
  const router = useRouter();

  const [fullName, setFullName] = useState("");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [village, setVillage] = useState("");
  const [district, setDistrict] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleRegister = () => {
    if (
      !fullName.trim() ||
      !mobile.trim() ||
      !email.trim() ||
      !village.trim() ||
      !district.trim() ||
      !password ||
      !confirmPassword
    ) {
      Alert.alert("Required Fields", "Please complete all the fields.");
      return;
    }

    if (fullName.trim().length < 3) {
      Alert.alert("Invalid Name", "Please enter your full name.");
      return;
    }

    if (!/^[6-9]\d{9}$/.test(mobile.trim())) {
      Alert.alert("Invalid Mobile", "Enter a valid 10-digit Indian mobile number.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      Alert.alert("Invalid Email", "Please enter a valid email address.");
      return;
    }

    if (password.length < 8) {
      Alert.alert("Weak Password", "Password must contain at least 8 characters.");
      return;
    }

    if (!/[A-Z]/.test(password) || !/[a-z]/.test(password) || !/\d/.test(password)) {
      Alert.alert(
        "Weak Password",
        "Use at least one uppercase letter, one lowercase letter and one number."
      );
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert("Password Mismatch", "Both passwords must match.");
      return;
    }

    Alert.alert(
      "Registration Not Connected",
      "Your information is validated. Connect an authentication backend to securely create your account."
    );
  };

  const renderInput = (
    label: string,
    placeholder: string,
    value: string,
    setter: (value: string) => void,
    icon: React.ComponentProps<typeof Ionicons>["name"],
    options?: {
      keyboardType?: "default" | "email-address" | "phone-pad";
      secure?: boolean;
      visible?: boolean;
      toggle?: () => void;
      maxLength?: number;
      capitalization?: "none" | "sentences" | "words" | "characters";
    }
  ) => {
    return (
      <View style={styles.field}>
        <Text style={styles.label}>{label}</Text>

        <View style={styles.inputContainer}>
          <Ionicons name={icon} size={19} color="#829187" />

          <TextInput
            style={styles.input}
            placeholder={placeholder}
            placeholderTextColor="#A5AEA7"
            value={value}
            onChangeText={setter}
            keyboardType={options?.keyboardType || "default"}
            secureTextEntry={options?.secure && !options.visible}
            maxLength={options?.maxLength}
            autoCapitalize={options?.capitalization || "words"}
            autoCorrect={false}
          />

          {options?.toggle && (
            <Pressable onPress={options.toggle} hitSlop={10}>
              <Ionicons
                name={options.visible ? "eye-off-outline" : "eye-outline"}
                size={20}
                color="#829187"
              />
            </Pressable>
          )}
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar
        barStyle="dark-content"
      />

      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={styles.container}
        >
          <View style={styles.header}>
            <Pressable
              style={styles.backButton}
              onPress={() => router.back()}
            >
              <Ionicons name="arrow-back" size={21} color="#244431" />
            </Pressable>

            <Text style={styles.headerCaption}>KISANMITRA ACCOUNT</Text>
          </View>

          <View style={styles.hero}>
            <View style={styles.heroIcon}>
              <Ionicons name="leaf" size={35} color="#FFFFFF" />
            </View>

            <Text style={styles.brand}>KisanMitra</Text>

            <Text style={styles.heroTitle}>
              Join the Farming Community
            </Text>

            <Text style={styles.heroDescription}>
              Create your account and access smarter farming resources,
              market insights and expert guidance.
            </Text>
          </View>

          <View style={styles.formCard}>
            <View style={styles.formHeading}>
              <Text style={styles.formTitle}>Create Account</Text>
              <Text style={styles.formSubtitle}>
                Enter your details to get started
              </Text>
            </View>

            {renderInput(
              "Full Name",
              "Enter your full name",
              fullName,
              setFullName,
              "person-outline"
            )}

            {renderInput(
              "Mobile Number",
              "10-digit mobile number",
              mobile,
              setMobile,
              "call-outline",
              {
                keyboardType: "phone-pad",
                maxLength: 10,
                capitalization: "none",
              }
            )}

            {renderInput(
              "Email Address",
              "Enter your email address",
              email,
              setEmail,
              "mail-outline",
              {
                keyboardType: "email-address",
                capitalization: "none",
              }
            )}

            <View style={styles.locationHeading}>
              <Ionicons name="location-outline" size={18} color={GREEN} />
              <Text style={styles.locationTitle}>Farm Location</Text>
            </View>

            {renderInput(
              "Village / Town",
              "Enter village or town",
              village,
              setVillage,
              "home-outline"
            )}

            {renderInput(
              "District",
              "Enter your district",
              district,
              setDistrict,
              "map-outline"
            )}

            <View style={styles.locationHeading}>
              <Ionicons name="shield-checkmark-outline" size={18} color={GREEN} />
              <Text style={styles.locationTitle}>Account Security</Text>
            </View>

            {renderInput(
              "Password",
              "Create a strong password",
              password,
              setPassword,
              "lock-closed-outline",
              {
                secure: true,
                visible: showPassword,
                toggle: () => setShowPassword(!showPassword),
                capitalization: "none",
              }
            )}

            <Text style={styles.passwordHint}>
              Minimum 8 characters, including uppercase, lowercase and a number.
            </Text>

            {renderInput(
              "Confirm Password",
              "Re-enter your password",
              confirmPassword,
              setConfirmPassword,
              "lock-closed-outline",
              {
                secure: true,
                visible: showConfirmPassword,
                toggle: () => setShowConfirmPassword(!showConfirmPassword),
                capitalization: "none",
              }
            )}

            <Pressable
              style={({ pressed }) => [
                styles.registerButton,
                pressed && styles.buttonPressed,
              ]}
              onPress={handleRegister}
            >
              <Text style={styles.registerButtonText}>
                Create My Account
              </Text>
              <Ionicons name="arrow-forward" size={20} color="#FFFFFF" />
            </Pressable>

            <View style={styles.loginRow}>
              <Text style={styles.loginText}>
                Already have an account?
              </Text>

              <Pressable onPress={() => router.replace("/login")}>
                <Text style={styles.loginLink}> Login</Text>
              </Pressable>
            </View>
          </View>

          <View style={styles.securityNote}>
            <Ionicons name="shield-checkmark" size={19} color={GREEN} />
            <Text style={styles.securityText}>
              Your personal information should be securely protected.
            </Text>
          </View>

          <Text style={styles.footer}>
            KisanMitra • Empowering Indian Agriculture
          </Text>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
    backgroundColor: "#F7FAF7",
  },
  container: {
    paddingHorizontal: 22,
    paddingTop: 10,
    paddingBottom: 35,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
  },
  backButton: {
    width: 43,
    height: 43,
    borderRadius: 14,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E6EDE7",
    alignItems: "center",
    justifyContent: "center",
  },
  headerCaption: {
    fontSize: 11,
    letterSpacing: 2,
    fontWeight: "800",
    color: GREEN,
  },
  hero: {
    alignItems: "center",
    marginTop: 25,
    marginBottom: 25,
  },
  heroIcon: {
    width: 69,
    height: 69,
    borderRadius: 22,
    backgroundColor: GREEN,
    alignItems: "center",
    justifyContent: "center",
    elevation: 4,
    shadowColor: GREEN,
    shadowOpacity: 0.2,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
  },
  brand: {
    fontSize: 24,
    fontWeight: "900",
    color: "#21432E",
    marginTop: 11,
  },
  heroTitle: {
    fontSize: 21,
    fontWeight: "800",
    color: "#243D2D",
    marginTop: 15,
    textAlign: "center",
  },
  heroDescription: {
    fontSize: 12,
    color: "#7F8D83",
    textAlign: "center",
    lineHeight: 20,
    marginTop: 8,
    paddingHorizontal: 8,
  },
  formCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 23,
    padding: 21,
    borderWidth: 1,
    borderColor: "#E7EEE8",
    elevation: 3,
    shadowColor: "#173A25",
    shadowOpacity: 0.05,
    shadowRadius: 13,
    shadowOffset: { width: 0, height: 4 },
  },
  formHeading: {
    marginBottom: 23,
  },
  formTitle: {
    fontSize: 23,
    fontWeight: "900",
    color: "#203B2B",
  },
  formSubtitle: {
    fontSize: 12,
    color: "#87938A",
    marginTop: 6,
  },
  field: {
    marginBottom: 17,
  },
  label: {
    fontSize: 12,
    fontWeight: "700",
    color: "#344B3C",
    marginBottom: 9,
  },
  inputContainer: {
    minHeight: 53,
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#E3EAE4",
    borderRadius: 13,
    paddingHorizontal: 13,
    gap: 11,
    backgroundColor: "#FCFDFC",
  },
  input: {
    flex: 1,
    height: 51,
    fontSize: 13,
    color: "#294132",
  },
  locationHeading: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginTop: 8,
    marginBottom: 17,
    paddingTop: 15,
    borderTopWidth: 1,
    borderTopColor: "#EEF2EF",
  },
  locationTitle: {
    fontSize: 14,
    fontWeight: "800",
    color: "#294333",
  },
  passwordHint: {
    fontSize: 10,
    lineHeight: 16,
    color: "#89968D",
    marginTop: -9,
    marginBottom: 17,
  },
  registerButton: {
    height: 55,
    borderRadius: 15,
    backgroundColor: GREEN,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
    marginTop: 8,
  },
  buttonPressed: {
    opacity: 0.8,
  },
  registerButtonText: {
    fontSize: 14,
    fontWeight: "800",
    color: "#FFFFFF",
  },
  loginRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 23,
  },
  loginText: {
    fontSize: 12,
    color: "#87938A",
  },
  loginLink: {
    fontSize: 12,
    fontWeight: "800",
    color: GREEN,
  },
  securityNote: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    marginTop: 23,
  },
  securityText: {
    fontSize: 10,
    color: "#829087",
    flexShrink: 1,
  },
  footer: {
    fontSize: 10,
    color: "#A1ADA4",
    textAlign: "center",
    marginTop: 20,
  },
});
