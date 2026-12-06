import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useMemo, useState } from "react";
import {
  Image,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { PrimaryButton } from "@/components/bilingual";
import { COLORS, FONTS, RADIUS, SHADOW } from "@/constants/jonaki";

type LanguageChoice = "bn" | "en";
type CharacterChoice = "jonaki" | "mimi" | "tuli" | "babu";

const characters: { id: CharacterChoice; nameBn: string; nameEn: string; color: string }[] = [
  { id: "jonaki", nameBn: "জোনাকি", nameEn: "Jonaki", color: COLORS.peach },
  { id: "mimi", nameBn: "মিমি", nameEn: "Mimi", color: COLORS.blushPink },
  { id: "tuli", nameBn: "টুলি", nameEn: "Tuli", color: COLORS.skyBlue },
  { id: "babu", nameBn: "বাবু", nameEn: "Babu", color: COLORS.lime },
];

export default function OnboardingScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [step, setStep] = useState(0);
  const [name, setName] = useState("");
  const [character, setCharacter] = useState<CharacterChoice>("jonaki");
  const [language, setLanguage] = useState<LanguageChoice>("bn");

  const title = useMemo(() => {
    if (step === 0) return { bn: "তোমার নাম কী?", en: "What is your name?" };
    if (step === 1) return { bn: "তোমার সঙ্গী বেছে নাও", en: "Choose your companion" };
    return { bn: "কোন ভাষায় শিখবে?", en: "Which language feels best?" };
  }, [step]);

  async function continueOnboarding() {
    if (step < 2) {
      setStep((value) => value + 1);
      return;
    }
    await AsyncStorage.setItem(
      "jonaki.profile",
      JSON.stringify({ name: name.trim() || "বন্ধু", character, language }),
    );
    router.replace("/map");
  }

  return (
    <KeyboardAvoidingView style={styles.screen} behavior={Platform.OS === "ios" ? "padding" : undefined}>
      <StatusBar style="dark" />
      <ScrollView contentContainerStyle={[styles.content, { paddingTop: Math.max(insets.top, 18), paddingBottom: Math.max(insets.bottom, 18) }]} keyboardShouldPersistTaps="handled">
        <View style={styles.header}>
          <View style={styles.brandDot} />
          <Text style={styles.brand}>জোনাকি</Text>
          <Text style={styles.brandEn}>Jonaki Kids</Text>
        </View>

        <View style={styles.progressRow} accessibilityLabel={`Onboarding step ${step + 1} of 3`}>
          {[0, 1, 2].map((item) => <View key={item} style={[styles.progressDot, item <= step && styles.progressDotActive]} />)}
        </View>

        <View style={styles.titleBlock}>
          <Text style={styles.titleBn}>{title.bn}</Text>
          <Text style={styles.titleEn}>{title.en}</Text>
        </View>

        {step === 0 ? (
          <View style={styles.nameStep}>
            <View style={styles.mascotBubble}>
              <Image source={require("@/assets/images/jonaki-mascot.png")} resizeMode="contain" style={styles.mascotImage} />
            </View>
            <Text style={styles.helperBn}>জোনাকি তোমার সঙ্গে শিখবে।</Text>
            <Text style={styles.helperEn}>Jonaki will learn with you.</Text>
            <TextInput
              value={name}
              onChangeText={setName}
              autoCapitalize="words"
              placeholder="তোমার নাম / Your name"
              placeholderTextColor={COLORS.olive}
              style={styles.nameInput}
              selectionColor={COLORS.peach}
              maxLength={30}
            />
          </View>
        ) : null}

        {step === 1 ? (
          <View style={styles.characterGrid}>
            {characters.map((item) => {
              const selected = character === item.id;
              return (
                <Pressable
                  key={item.id}
                  onPress={() => setCharacter(item.id)}
                  accessibilityRole="radio"
                  accessibilityState={{ selected }}
                  style={[styles.characterCard, { backgroundColor: item.color }, selected && styles.characterCardSelected]}
                >
                  <View style={styles.characterImageWrap}>
                    <Image source={require("@/assets/images/jonaki-mascot.png")} resizeMode="contain" style={styles.characterImage} />
                  </View>
                  <Text style={styles.characterBn}>{item.nameBn}</Text>
                  <Text style={styles.characterEn}>{item.nameEn}</Text>
                  {selected ? <View style={styles.selectedMark}><Text style={styles.selectedMarkText}>✓</Text></View> : null}
                </Pressable>
              );
            })}
          </View>
        ) : null}

        {step === 2 ? (
          <View style={styles.languageStep}>
            <Text style={styles.languageHintBn}>চাইলে পরে ভাষা বদলাতে পারবে।</Text>
            <Text style={styles.languageHintEn}>You can change this later.</Text>
            {([
              ["bn", "বাংলা", "Bengali", COLORS.freshGreen],
              ["en", "English", "ইংরেজি", COLORS.skyBlue],
            ] as const).map(([id, primary, secondary, color]) => {
              const selected = language === id;
              return (
                <Pressable
                  key={id}
                  onPress={() => setLanguage(id)}
                  accessibilityRole="radio"
                  accessibilityState={{ selected }}
                  style={[styles.languageCard, { borderColor: selected ? color : COLORS.olive, backgroundColor: selected ? `${color}22` : COLORS.cream }]}
                >
                  <View style={[styles.languageIcon, { backgroundColor: color }]}><Text style={styles.languageIconText}>{id === "bn" ? "অ" : "A"}</Text></View>
                  <View style={styles.languageCopy}><Text style={styles.languagePrimary}>{primary}</Text><Text style={styles.languageSecondary}>{secondary}</Text></View>
                  <View style={[styles.radio, selected && { backgroundColor: color, borderColor: color }]}>{selected ? <View style={styles.radioInner} /> : null}</View>
                </Pressable>
              );
            })}
          </View>
        ) : null}

        <View style={styles.footer}>
          <PrimaryButton bengali={step === 2 ? "চলো শুরু করি" : "পরের দিকে"} english={step === 2 ? "Let's begin" : "Next"} onPress={continueOnboarding} />
          <Pressable onPress={() => router.replace("/map")} style={styles.skipButton} accessibilityRole="button">
            <Text style={styles.skipBn}>এখন না</Text>
            <Text style={styles.skipEn}>Skip for now</Text>
          </Pressable>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: COLORS.cream },
  content: { flexGrow: 1, paddingHorizontal: 22 },
  header: { alignItems: "center", marginTop: 4 },
  brandDot: { width: 12, height: 12, borderRadius: 6, backgroundColor: COLORS.brightYellow, marginBottom: 2 },
  brand: { color: COLORS.deepPlum, fontFamily: FONTS.hindBold, fontSize: 22, lineHeight: 32 },
  brandEn: { color: COLORS.olive, fontFamily: FONTS.nunitoSemiBold, fontSize: 12, lineHeight: 18 },
  progressRow: { flexDirection: "row", justifyContent: "center", gap: 8, marginTop: 24 },
  progressDot: { width: 30, height: 7, borderRadius: 4, backgroundColor: `${COLORS.olive}55` },
  progressDotActive: { backgroundColor: COLORS.peach },
  titleBlock: { alignItems: "center", marginTop: 30, marginBottom: 22 },
  titleBn: { color: COLORS.deepPlum, fontFamily: FONTS.hindBold, fontSize: 28, lineHeight: 42, textAlign: "center" },
  titleEn: { color: COLORS.olive, fontFamily: FONTS.nunitoSemiBold, fontSize: 17, lineHeight: 26, textAlign: "center" },
  nameStep: { alignItems: "center", flex: 1 },
  mascotBubble: { width: 184, height: 184, borderRadius: 92, backgroundColor: COLORS.blushPink, alignItems: "center", justifyContent: "center", ...SHADOW.card },
  mascotImage: { width: 160, height: 160 },
  helperBn: { color: COLORS.deepPlum, fontFamily: FONTS.hindRegular, fontSize: 18, lineHeight: 30, marginTop: 24 },
  helperEn: { color: COLORS.olive, fontFamily: FONTS.nunitoRegular, fontSize: 15, lineHeight: 23 },
  nameInput: { width: "100%", minHeight: 62, borderWidth: 2, borderColor: COLORS.peach, borderRadius: RADIUS.button, backgroundColor: COLORS.cream, color: COLORS.deepPlum, fontFamily: FONTS.hindRegular, fontSize: 19, paddingHorizontal: 18, marginTop: 24 },
  characterGrid: { flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between", gap: 12 },
  characterCard: { width: "47.5%", minHeight: 190, borderRadius: RADIUS.card, padding: 12, alignItems: "center", position: "relative", ...SHADOW.card },
  characterCardSelected: { borderWidth: 3, borderColor: COLORS.deepPlum, transform: [{ scale: 1.02 }] },
  characterImageWrap: { width: 106, height: 106, borderRadius: 53, backgroundColor: `${COLORS.cream}CC`, alignItems: "center", justifyContent: "center" },
  characterImage: { width: 94, height: 94 },
  characterBn: { color: COLORS.deepPlum, fontFamily: FONTS.hindBold, fontSize: 18, lineHeight: 26, marginTop: 4 },
  characterEn: { color: COLORS.deepPlum, fontFamily: FONTS.nunitoSemiBold, fontSize: 12, lineHeight: 17, opacity: 0.78 },
  selectedMark: { position: "absolute", right: 9, top: 9, width: 25, height: 25, borderRadius: 13, backgroundColor: COLORS.deepPlum, alignItems: "center", justifyContent: "center" },
  selectedMarkText: { color: COLORS.cream, fontFamily: FONTS.nunitoBlack, fontSize: 16 },
  languageStep: { gap: 12 },
  languageHintBn: { color: COLORS.deepPlum, fontFamily: FONTS.hindRegular, fontSize: 17, lineHeight: 28, textAlign: "center" },
  languageHintEn: { color: COLORS.olive, fontFamily: FONTS.nunitoRegular, fontSize: 15, lineHeight: 23, textAlign: "center", marginBottom: 8 },
  languageCard: { minHeight: 90, borderWidth: 2, borderRadius: RADIUS.card, padding: 14, flexDirection: "row", alignItems: "center" },
  languageIcon: { width: 56, height: 56, borderRadius: 28, alignItems: "center", justifyContent: "center" },
  languageIconText: { color: COLORS.deepPlum, fontFamily: FONTS.nunitoBlack, fontSize: 25 },
  languageCopy: { flex: 1, marginLeft: 14 },
  languagePrimary: { color: COLORS.deepPlum, fontFamily: FONTS.hindBold, fontSize: 21, lineHeight: 30 },
  languageSecondary: { color: COLORS.olive, fontFamily: FONTS.nunitoRegular, fontSize: 14, lineHeight: 21 },
  radio: { width: 26, height: 26, borderWidth: 2, borderColor: COLORS.olive, borderRadius: 13, alignItems: "center", justifyContent: "center" },
  radioInner: { width: 10, height: 10, borderRadius: 5, backgroundColor: COLORS.cream },
  footer: { marginTop: "auto", paddingTop: 24 },
  skipButton: { minHeight: 48, alignItems: "center", justifyContent: "center", marginTop: 6 },
  skipBn: { color: COLORS.olive, fontFamily: FONTS.hindRegular, fontSize: 15, lineHeight: 22 },
  skipEn: { color: COLORS.olive, fontFamily: FONTS.nunitoRegular, fontSize: 12, lineHeight: 17 },
});
