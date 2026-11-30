
import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Pressable,
  TextInput,
  StatusBar,
  Keyboard,
  ActivityIndicator,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import * as Speech from "expo-speech";
import {
  ExpoSpeechRecognitionModule,
  useSpeechRecognitionEvent,
} from "expo-speech-recognition";

const COLORS = {
  background: "#F7FAF7",
  white: "#FFFFFF",
  primary: "#267A48",
  dark: "#173C29",
  text: "#203329",
  muted: "#7B8980",
  border: "#E7EEE8",
  greenBg: "#E8F4EA",
  lightGreen: "#F0F7F0",
  orange: "#D89A3B",
  red: "#D9534F",
};

type Message = {
  id: string;
  text: string;
  sender: "user" | "assistant";
};

type ApiResponse = {
  success: boolean;
  message?: string;
  data?: {
    answer?: string;
    language?: string;
  };
};

const languages = [
  { label: "हिंदी", value: "hi-IN" },
  { label: "छत्तीसगढ़ी", value: "hi-IN" },
  { label: "English", value: "en-IN" },
];

const suggestions = [
  {
    icon: "leaf-outline" as const,
    title: "फसल की देखभाल",
    question: "धान की फसल की अच्छी देखभाल कैसे करें?",
  },
  {
    icon: "water-outline" as const,
    title: "सिंचाई की जानकारी",
    question: "धान में कितने दिनों के अंतर पर पानी देना चाहिए?",
  },
  {
    icon: "bug-outline" as const,
    title: "कीट और रोग",
    question: "फसल को कीटों से कैसे बचाएं?",
  },
  {
    icon: "sunny-outline" as const,
    title: "खेती की सलाह",
    question: "अच्छी पैदावार के लिए क्या करना चाहिए?",
  },
];

export default function VoiceAssistantScreen() {
  const router = useRouter();

  const [selectedLanguage, setSelectedLanguage] = useState("hi-IN");
  const [languageLabel, setLanguageLabel] = useState("हिंदी");
  const [input, setInput] = useState("");
  const [transcript, setTranscript] = useState("");
  const [isListening, setIsListening] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);

  useSpeechRecognitionEvent("start", () => {
    setIsListening(true);
  });

  useSpeechRecognitionEvent("end", () => {
    setIsListening(false);
  });

  useSpeechRecognitionEvent("result", (event) => {
    const recognizedText =
      event.results?.[0]?.transcript ?? "";

    setTranscript(recognizedText);

    if (event.isFinal && recognizedText.trim()) {
      setInput(recognizedText.trim());
    }
  });

  useSpeechRecognitionEvent("error", (event) => {
    setIsListening(false);

    if (event.error !== "aborted" && event.error !== "no-speech") {
      console.warn("Speech recognition error:", event.error);
    }
  });

  useEffect(() => {
    return () => {
      ExpoSpeechRecognitionModule.abort();
      Speech.stop();
    };
  }, []);

  const startListening = async () => {
    try {
      if (isListening) {
        ExpoSpeechRecognitionModule.stop();
        return;
      }

      await Speech.stop();

      const permission =
        await ExpoSpeechRecognitionModule.requestPermissionsAsync();

      if (!permission.granted) {
        console.warn("Microphone permission denied.");
        return;
      }

      setTranscript("");
      setInput("");

      ExpoSpeechRecognitionModule.start({
        lang: selectedLanguage,
        interimResults: true,
        continuous: false,
        maxAlternatives: 1,
      });
    } catch (error) {
      setIsListening(false);
      console.warn("Unable to start microphone:", error);
    }
  };

const cleanTextForSpeech = (text: string): string => {
  return text
    // Code blocks और inline code हटाना
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/`([^`]+)`/g, "$1")

    // Markdown headings हटाना
    .replace(/^\s{0,3}#{1,6}\s*/gm, "")

    // Bold, italic और strikethrough formatting हटाना
    .replace(/(\*\*|__)(.*?)\1/g, "$2")
    .replace(/(\*|_)(.*?)\1/g, "$2")
    .replace(/~~(.*?)~~/g, "$1")

    // List numbering और bullet हटाना
    .replace(/^\s*(?:[-*+]|\d+[.)])\s+/gm, "")

    // Blockquote हटाना
    .replace(/^\s*>\s?/gm, "")

    // बचे हुए Markdown चिन्ह हटाना
    .replace(/[*_~#]/g, "")

    // अनावश्यक खाली जगह हटाना
    .replace(/[ \t]+/g, " ")
    .replace(/\n{2,}/g, "\n")
    .trim();
};

const speakText = async (text: string) => {
  try {
    const speechText = cleanTextForSpeech(text);

    if (!speechText) return;

    await Speech.stop();

    const voices = await Speech.getAvailableVoicesAsync();

    const targetLanguage =
      selectedLanguage === "en-IN" ? "en" : "hi";

    const matchingVoices = voices.filter((voice) =>
      voice.language.toLowerCase().startsWith(targetLanguage)
    );

    const bestVoice =
      matchingVoices.find(
        (voice) =>
          String(voice.quality).toLowerCase() === "enhanced"
      ) ?? matchingVoices[0];

    Speech.speak(speechText, {
      language: selectedLanguage,
      voice: bestVoice?.identifier,
      pitch: 1,
      rate: 0.9,
    });
  } catch (error) {
    console.warn("Speech playback error:", error);

    Speech.speak(cleanTextForSpeech(text), {
      language: selectedLanguage,
      pitch: 1,
      rate: 0.9,
    });
  }
};
  const stopSpeaking = () => {
    Speech.stop();
  };


  const sendMessage = async () => {
    const question = input.trim();

    if (!question || isSending) {
      return;
    }

    Keyboard.dismiss();

    // Backend currently supports Hindi and Chhattisgarhi only.
    if (languageLabel === "English") {
      setMessages((previous) => [
        ...previous,
        {
          id: `${Date.now()}-language`,
          text: "फिलहाल AI सेवा हिंदी और छत्तीसगढ़ी में उपलब्ध है। कृपया इनमें से कोई भाषा चुनें।",
          sender: "assistant",
        },
      ]);

      setInput("");
      setTranscript("");
      return;
    }

    const userMessage: Message = {
      id: `${Date.now()}-user`,
      text: question,
      sender: "user",
    };

    // Keep only the last 10 conversation messages for context.
    const history = messages.slice(-10).map((message) => ({
      role: message.sender,
      text: message.text,
    }));

    setMessages((previous) => [...previous, userMessage]);
    setInput("");
    setTranscript("");
    setIsSending(true);

    const controller = new AbortController();
    const timeoutId = setTimeout(() => {
      controller.abort();
    }, 45000);

    try {
      const API_URL = process.env.EXPO_PUBLIC_API_URL?.replace(
        /\/+$/,
        ""
      );

      if (!API_URL) {
        throw new Error(
          "API URL configured nahi hai. Project ki .env file check karein."
        );
      }

      const response = await fetch(
        `${API_URL}/api/voice/chat`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            message: question,
            language:
              languageLabel === "छत्तीसगढ़ी"
                ? "Chhattisgarhi"
                : "Hindi",
            history,
          }),
          signal: controller.signal,
        }
      );

      const result: ApiResponse = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.message || "AI se response nahi mil paya."
        );
      }

      const answer = result.data?.answer;

      if (!answer || typeof answer !== "string") {
        throw new Error(
          "AI response ka format invalid hai."
        );
      }

      setMessages((previous) => [
        ...previous,
        {
          id: `${Date.now()}-assistant`,
          text: answer,
          sender: "assistant",
        },
      ]);
    } catch (error) {
      let errorMessage =
        "Kuch galat ho gaya. Kripya dobara try karein.";

      if (error instanceof Error) {
        if (error.name === "AbortError") {
          errorMessage =
            "AI response mein samay lag raha hai. Kripya dobara try karein.";
        } else {
          errorMessage = error.message;
        }
      }

      setMessages((previous) => [
        ...previous,
        {
          id: `${Date.now()}-error`,
          text: errorMessage,
          sender: "assistant",
        },
      ]);

      console.warn("[VOICE API ERROR]", error);
    } finally {
      clearTimeout(timeoutId);
      setIsSending(false);
    }
  };

  const handleSuggestion = (question: string) => {
    setInput(question);
  };

  const clearConversation = () => {
    setMessages([]);
    setTranscript("");
    setInput("");
    Speech.stop();

    if (isListening) {
      ExpoSpeechRecognitionModule.stop();
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />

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
        >
          <Ionicons
            name="arrow-back"
            size={21}
            color={COLORS.text}
          />
        </Pressable>

        <View style={styles.headerText}>
          <Text style={styles.headerTitle}>
            Kisan Voice Assistant
          </Text>
          <Text style={styles.headerSubtitle}>
            आपका अपना खेती सलाहकार
          </Text>
        </View>

        <View style={styles.headerIcon}>
          <Ionicons
            name="chatbubbles-outline"
            size={22}
            color={COLORS.primary}
          />
        </View>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.heroCard}>
          <View style={styles.heroTop}>
            <View style={styles.aiBadge}>
              <View style={styles.onlineDot} />
              <Text style={styles.aiBadgeText}>
                FARMING ASSISTANT
              </Text>
            </View>

            <Ionicons
              name="sparkles"
              size={23}
              color="#D5A34D"
            />
          </View>

          <Text style={styles.heroTitle}>
            खेती की बात,{"\n"}
            अब अपनी भाषा में।
          </Text>

          <Text style={styles.heroDescription}>
            खेती से जुड़ा कोई भी सवाल पूछें। अपनी भाषा में बोलें
            या लिखें।
          </Text>

          <View style={styles.heroFooter}>
            <Ionicons
              name="shield-checkmark-outline"
              size={15}
              color="#D9EBDD"
            />
            <Text style={styles.heroFooterText}>
              किसानों के लिए आसान बातचीत
            </Text>
          </View>
        </View>

        <View style={styles.languageSection}>
          <View style={styles.sectionHeading}>
            <View>
              <Text style={styles.sectionTitle}>
                अपनी भाषा चुनें
              </Text>
              <Text style={styles.sectionSubtitle}>
                Choose your preferred language
              </Text>
            </View>

            <Ionicons
              name="language-outline"
              size={22}
              color={COLORS.primary}
            />
          </View>

          <View style={styles.languageList}>
            {languages.map((language) => {
              const active = languageLabel === language.label;

              return (
                <Pressable
                  key={language.label}
                  onPress={() => {
                    setSelectedLanguage(language.value);
                    setLanguageLabel(language.label);
                  }}
                  style={[
                    styles.languageButton,
                    active && styles.activeLanguageButton,
                  ]}
                >
                  <Text
                    style={[
                      styles.languageText,
                      active && styles.activeLanguageText,
                    ]}
                  >
                    {language.label}
                  </Text>

                  {active && (
                    <Ionicons
                      name="checkmark-circle"
                      size={17}
                      color={COLORS.primary}
                    />
                  )}
                </Pressable>
              );
            })}
          </View>
        </View>

        <View style={styles.voiceCard}>
          <View style={styles.voiceCardHeader}>
            <View>
              <Text style={styles.sectionTitle}>
                बोलकर पूछें
              </Text>
              <Text style={styles.sectionSubtitle}>
                Tap the microphone to start
              </Text>
            </View>

            <View style={styles.micLabel}>
              <Ionicons
                name="mic-outline"
                size={13}
                color={COLORS.primary}
              />
              <Text style={styles.micLabelText}>VOICE</Text>
            </View>
          </View>

          <View style={styles.micArea}>
            <View
              style={[
                styles.micOuterRing,
                isListening && styles.listeningRing,
              ]}
            >
              <Pressable
                onPress={startListening}
                style={[
                  styles.micButton,
                  isListening && styles.activeMicButton,
                ]}
              >
                <Ionicons
                  name={isListening ? "stop" : "mic"}
                  size={36}
                  color={COLORS.white}
                />
              </Pressable>
            </View>

            <Text style={styles.micTitle}>
              {isListening
                ? "सुन रहे हैं..."
                : "माइक दबाकर बोलें"}
            </Text>

            <Text style={styles.micDescription}>
              {isListening
                ? "अपना सवाल बोलें और पूरा होने पर रुकें"
                : "आपकी आवाज़ को टेक्स्ट में बदला जाएगा"}
            </Text>

            {isListening && (
              <View style={styles.listeningIndicator}>
                <View style={styles.pulseDot} />
                <Text style={styles.listeningText}>
                  Listening
                </Text>
              </View>
            )}
          </View>

          {(transcript || input) ? (
            <View style={styles.transcriptBox}>
              <View style={styles.transcriptHeader}>
                <Text style={styles.transcriptLabel}>
                  आपका सवाल
                </Text>
                <Ionicons
                  name="checkmark-circle"
                  size={17}
                  color={COLORS.primary}
                />
              </View>

              <Text style={styles.transcriptText}>
                {input || transcript}
              </Text>
            </View>
          ) : null}
        </View>

        <View style={styles.suggestionSection}>
          <View style={styles.sectionHeading}>
            <View>
              <Text style={styles.sectionTitle}>
                आप ये भी पूछ सकते हैं
              </Text>
              <Text style={styles.sectionSubtitle}>
                कुछ उपयोगी सवाल
              </Text>
            </View>

            <Ionicons
              name="bulb-outline"
              size={21}
              color={COLORS.orange}
            />
          </View>

          <View style={styles.suggestionGrid}>
            {suggestions.map((item) => (
              <Pressable
                key={item.title}
                onPress={() => handleSuggestion(item.question)}
                style={styles.suggestionCard}
              >
                <View style={styles.suggestionIcon}>
                  <Ionicons
                    name={item.icon}
                    size={21}
                    color={COLORS.primary}
                  />
                </View>

                <Text style={styles.suggestionTitle}>
                  {item.title}
                </Text>

                <Ionicons
                  name="arrow-up-outline"
                  size={16}
                  color={COLORS.muted}
                  style={styles.suggestionArrow}
                />
              </Pressable>
            ))}
          </View>
        </View>

        <View style={styles.chatSection}>
          <View style={styles.chatHeading}>
            <View>
              <Text style={styles.sectionTitle}>
                बातचीत
              </Text>
              <Text style={styles.sectionSubtitle}>
                Your conversation
              </Text>
            </View>

            {messages.length > 0 && (
              <Pressable onPress={clearConversation}>
                <Text style={styles.clearText}>
                  Clear chat
                </Text>
              </Pressable>
            )}
          </View>

          {messages.length === 0 ? (
            <View style={styles.emptyChat}>
              <View style={styles.emptyChatIcon}>
                <Ionicons
                  name="chatbubble-ellipses-outline"
                  size={26}
                  color={COLORS.primary}
                />
              </View>

              <Text style={styles.emptyChatTitle}>
                बातचीत यहाँ दिखाई देगी
              </Text>

              <Text style={styles.emptyChatDescription}>
                अपना पहला सवाल पूछकर शुरुआत करें।
              </Text>
            </View>
          ) : (
            messages.map((message) => (
              <View
                key={message.id}
                style={[
                  styles.messageRow,
                  message.sender === "user" &&
                    styles.userMessageRow,
                ]}
              >
                {message.sender === "assistant" && (
                  <View style={styles.messageAvatar}>
                    <Ionicons
                      name="leaf"
                      size={17}
                      color={COLORS.primary}
                    />
                  </View>
                )}

                <View
                  style={[
                    styles.messageBubble,
                    message.sender === "user"
                      ? styles.userBubble
                      : styles.assistantBubble,
                  ]}
                >
                  <Text
                    style={[
                      styles.messageText,
                      message.sender === "user" &&
                        styles.userMessageText,
                    ]}
                  >
                    {message.text}
                  </Text>

                  {message.sender === "assistant" && (
                    <Pressable
                      onPress={() => speakText(message.text)}
                      style={styles.speakButton}
                    >
                      <Ionicons
                        name="volume-high-outline"
                        size={17}
                        color={COLORS.primary}
                      />

                      <Text style={styles.speakText}>
                        सुनें
                      </Text>
                    </Pressable>
                  )}
                </View>
              </View>
            ))
          )}

          {isSending && (
            <View style={styles.messageRow}>
              <View style={styles.messageAvatar}>
                <Ionicons
                  name="leaf"
                  size={17}
                  color={COLORS.primary}
                />
              </View>

              <View style={styles.loadingBubble}>
                <ActivityIndicator
                  size="small"
                  color={COLORS.primary}
                />
                <Text style={styles.loadingText}>
                  AI जवाब तैयार कर रहा है...
                </Text>
              </View>
            </View>
          )}
        </View>

        <View style={styles.bottomInfo}>
          <Ionicons
            name="information-circle-outline"
            size={17}
            color={COLORS.muted}
          />

          <Text style={styles.bottomInfoText}>
            आवाज़ पहचानने और जवाब सुनने की सुविधा आपके डिवाइस
            की भाषा एवं आवाज़ सेवाओं पर निर्भर करती है।
          </Text>
        </View>
      </ScrollView>

      <View style={styles.inputContainer}>
        <View style={styles.inputBox}>
          <TextInput
            value={input}
            onChangeText={setInput}
            placeholder="अपना सवाल यहाँ लिखें..."
            placeholderTextColor="#9AA69D"
            style={styles.textInput}
            multiline
            maxLength={2000}
            returnKeyType="send"
            blurOnSubmit={false}
            onSubmitEditing={sendMessage}
          />

          <Pressable
            onPress={sendMessage}
            disabled={!input.trim() || isSending}
            style={[
              styles.sendButton,
              (!input.trim() || isSending) &&
                styles.disabledSendButton,
            ]}
          >
            {isSending ? (
              <ActivityIndicator color={COLORS.white} />
            ) : (
              <Ionicons
                name="arrow-up"
                size={22}
                color={COLORS.white}
              />
            )}
          </Pressable>
        </View>

        <Text style={styles.inputFooter}>
          KisanMitra • Smart Farming Assistant
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 13,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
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
  headerText: {
    flex: 1,
    marginLeft: 13,
  },
  headerTitle: {
    fontSize: 17,
    fontWeight: "900",
    color: COLORS.text,
  },
  headerSubtitle: {
    fontSize: 10,
    color: COLORS.muted,
    marginTop: 4,
  },
  headerIcon: {
    width: 43,
    height: 43,
    borderRadius: 14,
    backgroundColor: COLORS.greenBg,
    alignItems: "center",
    justifyContent: "center",
  },
  scrollView: {
    flex: 1,
  },
  container: {
    paddingHorizontal: 19,
    paddingTop: 17,
    paddingBottom: 25,
  },
  heroCard: {
    backgroundColor: COLORS.dark,
    borderRadius: 22,
    padding: 21,
    overflow: "hidden",
    marginBottom: 25,
  },
  heroTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },
  aiBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
    backgroundColor: "rgba(255,255,255,0.12)",
    paddingHorizontal: 11,
    paddingVertical: 7,
    borderRadius: 20,
  },
  onlineDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: "#8FE0A2",
  },
  aiBadgeText: {
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 1,
    color: "#E2F1E5",
  },
  heroTitle: {
    fontSize: 27,
    lineHeight: 37,
    fontWeight: "900",
    color: COLORS.white,
  },
  heroDescription: {
    fontSize: 12,
    lineHeight: 20,
    color: "#D1E1D5",
    marginTop: 10,
    maxWidth: 270,
  },
  heroFooter: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
    marginTop: 21,
  },
  heroFooterText: {
    fontSize: 10,
    color: "#D9EBDD",
    fontWeight: "600",
  },
  sectionHeading: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 14,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "900",
    color: COLORS.text,
  },
  sectionSubtitle: {
    fontSize: 10,
    color: COLORS.muted,
    marginTop: 5,
  },
  languageSection: {
    marginBottom: 25,
  },
  languageList: {
    flexDirection: "row",
    gap: 8,
  },
  languageButton: {
    flex: 1,
    minHeight: 43,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 5,
    paddingHorizontal: 6,
    borderRadius: 12,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  activeLanguageButton: {
    backgroundColor: COLORS.greenBg,
    borderColor: "#B9DCC1",
  },
  languageText: {
    fontSize: 11,
    fontWeight: "700",
    color: COLORS.muted,
  },
  activeLanguageText: {
    color: COLORS.primary,
  },
  voiceCard: {
    backgroundColor: COLORS.white,
    borderRadius: 21,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 18,
    marginBottom: 26,
  },
  voiceCardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  micLabel: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    backgroundColor: COLORS.greenBg,
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: 20,
  },
  micLabelText: {
    fontSize: 9,
    fontWeight: "900",
    color: COLORS.primary,
    letterSpacing: 0.7,
  },
  micArea: {
    alignItems: "center",
    paddingVertical: 30,
  },
  micOuterRing: {
    width: 115,
    height: 115,
    borderRadius: 60,
    backgroundColor: "#EAF5EC",
    alignItems: "center",
    justifyContent: "center",
  },
  listeningRing: {
    backgroundColor: "#FDEDEC",
    borderWidth: 3,
    borderColor: "#F4C8C6",
  },
  micButton: {
    width: 83,
    height: 83,
    borderRadius: 44,
    backgroundColor: COLORS.primary,
    alignItems: "center",
    justifyContent: "center",
    elevation: 5,
  },
  activeMicButton: {
    backgroundColor: COLORS.red,
  },
  micTitle: {
    fontSize: 15,
    fontWeight: "900",
    color: COLORS.text,
    marginTop: 19,
  },
  micDescription: {
    fontSize: 10,
    color: COLORS.muted,
    marginTop: 7,
    textAlign: "center",
  },
  listeningIndicator: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
    marginTop: 13,
  },
  pulseDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: COLORS.red,
  },
  listeningText: {
    fontSize: 10,
    fontWeight: "800",
    color: COLORS.red,
  },
  transcriptBox: {
    backgroundColor: COLORS.lightGreen,
    borderRadius: 13,
    padding: 13,
    borderWidth: 1,
    borderColor: "#DCEBDE",
  },
  transcriptHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  transcriptLabel: {
    fontSize: 10,
    fontWeight: "800",
    color: COLORS.primary,
  },
  transcriptText: {
    fontSize: 13,
    lineHeight: 21,
    color: COLORS.text,
    marginTop: 8,
  },
  suggestionSection: {
    marginBottom: 26,
  },
  suggestionGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 11,
  },
  suggestionCard: {
    width: "48%",
    flexGrow: 1,
    minHeight: 105,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 16,
    padding: 13,
  },
  suggestionIcon: {
    width: 36,
    height: 36,
    borderRadius: 11,
    backgroundColor: COLORS.greenBg,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 10,
  },
  suggestionTitle: {
    fontSize: 11,
    fontWeight: "800",
    color: COLORS.text,
  },
  suggestionArrow: {
    position: "absolute",
    right: 12,
    top: 14,
  },
  chatSection: {
    marginBottom: 20,
  },
  chatHeading: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 13,
  },
  clearText: {
    fontSize: 10,
    fontWeight: "800",
    color: COLORS.red,
  },
  emptyChat: {
    backgroundColor: COLORS.white,
    borderRadius: 17,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 25,
    alignItems: "center",
  },
  emptyChatIcon: {
    width: 51,
    height: 51,
    borderRadius: 17,
    backgroundColor: COLORS.greenBg,
    justifyContent: "center",
    alignItems: "center",
  },
  emptyChatTitle: {
    fontSize: 12,
    fontWeight: "900",
    color: COLORS.text,
    marginTop: 12,
  },
  emptyChatDescription: {
    fontSize: 10,
    color: COLORS.muted,
    marginTop: 6,
  },
  messageRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 9,
    marginBottom: 13,
  },
  userMessageRow: {
    justifyContent: "flex-end",
  },
  messageAvatar: {
    width: 32,
    height: 32,
    borderRadius: 11,
    backgroundColor: COLORS.greenBg,
    alignItems: "center",
    justifyContent: "center",
  },
  messageBubble: {
    maxWidth: "82%",
    padding: 13,
    borderRadius: 15,
  },
  assistantBubble: {
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderTopLeftRadius: 4,
  },
  userBubble: {
    backgroundColor: COLORS.primary,
    borderTopRightRadius: 4,
  },
  messageText: {
    fontSize: 12,
    lineHeight: 19,
    color: COLORS.text,
  },
  userMessageText: {
    color: COLORS.white,
  },
  speakButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    marginTop: 10,
    paddingTop: 9,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  speakText: {
    fontSize: 10,
    fontWeight: "800",
    color: COLORS.primary,
  },
  loadingBubble: {
    flexDirection: "row",
    alignItems: "center",
    gap: 9,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 15,
    borderTopLeftRadius: 4,
    padding: 13,
  },
  loadingText: {
    fontSize: 11,
    color: COLORS.muted,
  },
  bottomInfo: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 8,
    paddingHorizontal: 5,
  },
  bottomInfoText: {
    flex: 1,
    fontSize: 9,
    lineHeight: 15,
    color: COLORS.muted,
  },
  inputContainer: {
    backgroundColor: COLORS.white,
    paddingHorizontal: 17,
    paddingTop: 12,
    paddingBottom: 7,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  inputBox: {
    minHeight: 51,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.background,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 15,
    paddingLeft: 14,
    paddingRight: 6,
  },
  textInput: {
    flex: 1,
    maxHeight: 85,
    fontSize: 12,
    color: COLORS.text,
    paddingVertical: 10,
  },
  sendButton: {
    width: 39,
    height: 39,
    borderRadius: 12,
    backgroundColor: COLORS.primary,
    alignItems: "center",
    justifyContent: "center",
  },
  disabledSendButton: {
    opacity: 0.45,
  },
  inputFooter: {
    textAlign: "center",
    fontSize: 9,
    color: COLORS.muted,
    marginTop: 8,
  },
});
