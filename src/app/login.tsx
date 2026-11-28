
import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  Pressable,
  ScrollView,
  StatusBar,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";

const GREEN = "#16834A";

export default function LoginScreen() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = () => {
    if (!email.trim() || !password.trim()) {
      Alert.alert("Missing Information", "Please enter your email/mobile and password.");
      return;
    }

    if (password.length < 6) {
      Alert.alert("Invalid Password", "Password must contain at least 6 characters.");
      return;
    }

    Alert.alert(
      "Login Not Connected",
      "Authentication service needs to be connected before login can be completed."
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content"  />

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.container}
        >
          <Pressable
            style={styles.backButton}
            onPress={() => router.back()}
          >
            <Ionicons name="arrow-back" size={22} color="#234331" />
          </Pressable>

          <View style={styles.hero}>
            <View style={styles.logoCircle}>
              <Ionicons name="leaf" size={43} color="#FFFFFF" />
            </View>

            <Text style={styles.brandName}>KisanMitra</Text>
            <Text style={styles.brandTagline}>
              Smart Farming. Better Tomorrow.
            </Text>
          </View>

          <View style={styles.formCard}>
            <Text style={styles.heading}>Welcome Back!</Text>
            <Text style={styles.description}>
              Login to access your farming dashboard and services.
            </Text>

            <Text style={styles.label}>Email or Mobile Number</Text>

            <View style={styles.inputContainer}>
              <Ionicons
                name="person-outline"
                size={20}
                color="#829187"
              />
              <TextInput
                style={styles.input}
                placeholder="Enter email or mobile number"
                placeholderTextColor="#A4AEA7"
                value={email}
                onChangeText={setEmail}
                autoCapitalize="none"
                keyboardType="email-address"
              />
            </View>

            <Text style={styles.label}>Password</Text>

            <View style={styles.inputContainer}>
              <Ionicons
                name="lock-closed-outline"
                size={20}
                color="#829187"
              />

              <TextInput
                style={styles.input}
                placeholder="Enter your password"
                placeholderTextColor="#A4AEA7"
                value={password}
                onChangeText={setPassword}
                secureTextEntry={!showPassword}
                autoCapitalize="none"
              />

              <Pressable onPress={() => setShowPassword(!showPassword)}>
                <Ionicons
                  name={showPassword ? "eye-off-outline" : "eye-outline"}
                  size={21}
                  color="#829187"
                />
              </Pressable>
            </View>

            <Pressable
              style={styles.forgotButton}
              onPress={() =>
                Alert.alert(
                  "Password Recovery",
                  "Password recovery service will be available after backend integration."
                )
              }
            >
              <Text style={styles.forgotText}>Forgot Password?</Text>
            </Pressable>

            <Pressable
              style={styles.loginButton}
              onPress={handleLogin}
            >
              <Text style={styles.loginButtonText}>Login to Account</Text>
              <Ionicons name="arrow-forward" size={19} color="#FFFFFF" />
            </Pressable>

            <View style={styles.registerRow}>
              <Text style={styles.registerText}>
                Don't have an account?
              </Text>

              <Pressable onPress={() => router.push("/register")}>
                <Text style={styles.registerLink}> Register Now</Text>
              </Pressable>
            </View>
          </View>

          <View style={styles.securityRow}>
            <Ionicons name="shield-checkmark-outline" size={18} color={GREEN} />
            <Text style={styles.securityText}>
              Your account security matters to us
            </Text>
          </View>

          <Pressable
            style={styles.homeButton}
            onPress={() => router.replace("/")}
          >
            <Ionicons name="home-outline" size={17} color={GREEN} />
            <Text style={styles.homeButtonText}>Continue as Guest</Text>
          </Pressable>

          <Text style={styles.footer}>KisanMitra • Empowering Indian Farmers</Text>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#F7FAF7",
  },
  container: {
    paddingHorizontal: 23,
    paddingTop: 12,
    paddingBottom: 35,
  },
  backButton: {
    width: 43,
    height: 43,
    borderRadius: 14,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E7EEE8",
    alignItems: "center",
    justifyContent: "center",
  },
  hero: {
    alignItems: "center",
    marginTop: 22,
    marginBottom: 27,
  },
  logoCircle: {
    width: 83,
    height: 83,
    borderRadius: 27,
    backgroundColor: GREEN,
    justifyContent: "center",
    alignItems: "center",
    elevation: 5,
    shadowColor: GREEN,
    shadowOpacity: 0.2,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 5 },
  },
  brandName: {
    fontSize: 27,
    fontWeight: "900",
    color: "#21442F",
    marginTop: 13,
  },
  brandTagline: {
    fontSize: 12,
    color: "#829187",
    marginTop: 5,
  },
  formCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 23,
    padding: 22,
    borderWidth: 1,
    borderColor: "#E9EFEA",
    elevation: 3,
    shadowColor: "#173A25",
    shadowOpacity: 0.05,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
  },
  heading: {
    fontSize: 25,
    fontWeight: "900",
    color: "#203B2B",
  },
  description: {
    fontSize: 12,
    lineHeight: 19,
    color: "#87938A",
    marginTop: 8,
    marginBottom: 25,
  },
  label: {
    fontSize: 13,
    fontWeight: "700",
    color: "#344B3C",
    marginBottom: 9,
  },
  inputContainer: {
    height: 55,
    borderWidth: 1,
    borderColor: "#E4EBE5",
    borderRadius: 14,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 14,
    gap: 11,
    marginBottom: 20,
    backgroundColor: "#FCFDFC",
  },
  input: {
    flex: 1,
    fontSize: 13,
    color: "#263D2F",
    height: "100%",
  },
  forgotButton: {
    alignSelf: "flex-end",
    marginTop: -7,
    marginBottom: 23,
  },
  forgotText: {
    color: GREEN,
    fontSize: 12,
    fontWeight: "700",
  },
  loginButton: {
    height: 55,
    borderRadius: 15,
    backgroundColor: GREEN,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 12,
  },
  loginButtonText: {
    fontSize: 14,
    fontWeight: "800",
    color: "#FFFFFF",
  },
  registerRow: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 23,
    flexWrap: "wrap",
  },
  registerText: {
    color: "#89958C",
    fontSize: 12,
  },
  registerLink: {
    color: GREEN,
    fontSize: 12,
    fontWeight: "800",
  },
  securityRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    marginTop: 25,
  },
  securityText: {
    fontSize: 11,
    color: "#7C8C80",
  },
  homeButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    marginTop: 22,
    paddingVertical: 12,
  },
  homeButtonText: {
    fontSize: 13,
    color: GREEN,
    fontWeight: "700",
  },
  footer: {
    fontSize: 10,
    color: "#A1ADA4",
    textAlign: "center",
    marginTop: 17,
  },
});
