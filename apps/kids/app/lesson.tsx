import { MaterialIcons } from "@expo/vector-icons";
import * as Speech from "expo-speech";
import { useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { PrimaryButton } from "@/components/bilingual";
import { Mascot } from "@/components/mascot";
import lessonData from "@/data/lessons.json";
import { COLORS, FONTS, RADIUS, SHADOW } from "@/constants/jonaki";

const lesson = lessonData.lessons[0];

export default function LessonScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [speaking, setSpeaking] = useState(false);

  function playLessonAudio() {
    if (speaking) {
      Speech.stop();
      setSpeaking(false);
      return;
    }
    setSpeaking(true);
    Speech.speak(`${lesson.bodyBn}. ${lesson.bodyEn}`, {
      language: "bn-BD",
      rate: 0.82,
      onDone: () => setSpeaking(false),
      onStopped: () => setSpeaking(false),
      onError: () => setSpeaking(false),
    });
  }

  return (
    <View style={styles.screen}>
      <StatusBar style="dark" />
      <ScrollView contentContainerStyle={{ paddingBottom: Math.max(insets.bottom, 18) + 92 }} showsVerticalScrollIndicator={false}>
        <View style={[styles.header, { paddingTop: Math.max(insets.top, 16) + 8 }]}>
          <Pressable onPress={() => router.back()} style={styles.backButton} accessibilityRole="button" accessibilityLabel="Back to map">
            <MaterialIcons name="arrow-back" size={24} color={COLORS.deepPlum} />
          </Pressable>
          <View style={styles.headerCopy}><Text style={styles.headerBn}>{lesson.titleBn}</Text><Text style={styles.headerEn}>{lesson.titleEn}</Text></View>
          <View style={styles.lessonMark}><Text style={styles.lessonMarkText}>১</Text></View>
        </View>

        <View style={styles.progressTrack}><View style={styles.progressFill} /></View>

        <View style={styles.lessonCard}>
          <View style={styles.illustrationWrap}>
            <Image source={require("@/assets/images/jonaki-mascot.png")} resizeMode="contain" style={styles.illustration} />
            <View style={styles.illustrationSun} />
            <View style={[styles.illustrationSpark, styles.sparkOne]} />
            <View style={[styles.illustrationSpark, styles.sparkTwo]} />
          </View>
          <View style={styles.lessonCopy}>
            <Text style={styles.bodyBn}>{lesson.bodyBn}</Text>
            <Text style={styles.bodyEn}>{lesson.bodyEn}</Text>
          </View>
          <Pressable onPress={playLessonAudio} style={({ pressed }) => [styles.audioButton, speaking && styles.audioButtonActive, pressed && styles.pressed]} accessibilityRole="button" accessibilityLabel={`${lesson.audioLabelBn}, ${lesson.audioLabelEn}`}>
            <MaterialIcons name={speaking ? "stop" : "volume-up"} size={25} color={COLORS.cream} />
            <View><Text style={styles.audioBn}>{speaking ? "থামাই" : lesson.audioLabelBn}</Text><Text style={styles.audioEn}>{speaking ? "Stop" : lesson.audioLabelEn}</Text></View>
          </Pressable>
        </View>

        <View style={styles.mascotRow}><Mascot state="idle" size={82} /><View style={styles.mascotBubble}><Text style={styles.mascotBubbleBn}>মন দিয়ে শোনো!</Text><Text style={styles.mascotBubbleEn}>Listen closely!</Text></View></View>
      </ScrollView>
      <View style={[styles.footer, { paddingBottom: Math.max(insets.bottom, 12) }]}><PrimaryButton bengali="পরের দিকে →" english="Next" onPress={() => { Speech.stop(); router.push("/complete"); }} /></View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: COLORS.cream },
  header: { minHeight: 70, paddingHorizontal: 18, flexDirection: "row", alignItems: "center" },
  backButton: { width: 48, height: 48, borderRadius: 24, backgroundColor: `${COLORS.olive}26`, alignItems: "center", justifyContent: "center" },
  headerCopy: { flex: 1, marginLeft: 12 },
  headerBn: { color: COLORS.deepPlum, fontFamily: FONTS.hindBold, fontSize: 20, lineHeight: 29 },
  headerEn: { color: COLORS.olive, fontFamily: FONTS.nunitoRegular, fontSize: 13, lineHeight: 19 },
  lessonMark: { width: 36, height: 36, borderRadius: 18, backgroundColor: COLORS.brightYellow, alignItems: "center", justifyContent: "center" },
  lessonMarkText: { color: COLORS.deepPlum, fontFamily: FONTS.nunitoBlack, fontSize: 16 },
  progressTrack: { height: 8, borderRadius: 4, backgroundColor: `${COLORS.olive}33`, marginHorizontal: 18, overflow: "hidden" },
  progressFill: { height: "100%", width: "42%", borderRadius: 4, backgroundColor: COLORS.peach },
  lessonCard: { margin: 18, backgroundColor: COLORS.cream, borderRadius: RADIUS.card, overflow: "hidden", ...SHADOW.card },
  illustrationWrap: { minHeight: 250, backgroundColor: COLORS.skyBlue, alignItems: "center", justifyContent: "center", overflow: "hidden", position: "relative" },
  illustrationSun: { position: "absolute", top: 28, right: 26, width: 54, height: 54, borderRadius: 27, backgroundColor: COLORS.brightYellow, opacity: 0.9 },
  illustration: { width: 222, height: 222, zIndex: 2 },
  illustrationSpark: { position: "absolute", width: 17, height: 17, borderRadius: 9, backgroundColor: COLORS.brightYellow, zIndex: 1 },
  sparkOne: { top: 80, left: 38 },
  sparkTwo: { bottom: 42, right: 45 },
  lessonCopy: { padding: 18, paddingBottom: 12 },
  bodyBn: { color: COLORS.deepPlum, fontFamily: FONTS.hindBold, fontSize: 20, lineHeight: 34 },
  bodyEn: { color: COLORS.olive, fontFamily: FONTS.nunitoRegular, fontSize: 16, lineHeight: 26, marginTop: 9 },
  audioButton: { marginHorizontal: 18, marginBottom: 18, minHeight: 60, borderRadius: RADIUS.button, backgroundColor: COLORS.peach, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 10 },
  audioButtonActive: { backgroundColor: COLORS.freshGreen },
  audioBn: { color: COLORS.cream, fontFamily: FONTS.hindBold, fontSize: 17, lineHeight: 24 },
  audioEn: { color: COLORS.cream, fontFamily: FONTS.nunitoRegular, fontSize: 12, lineHeight: 17, opacity: 0.9 },
  pressed: { opacity: 0.84, transform: [{ scale: 0.98 }] },
  mascotRow: { flexDirection: "row", alignItems: "center", paddingHorizontal: 28, marginTop: 2 },
  mascotBubble: { marginLeft: 8, backgroundColor: COLORS.blushPink, borderRadius: 15, paddingHorizontal: 13, paddingVertical: 8, flex: 1 },
  mascotBubbleBn: { color: COLORS.deepPlum, fontFamily: FONTS.hindBold, fontSize: 16, lineHeight: 23 },
  mascotBubbleEn: { color: COLORS.olive, fontFamily: FONTS.nunitoRegular, fontSize: 12, lineHeight: 17 },
  footer: { position: "absolute", left: 0, right: 0, bottom: 0, backgroundColor: `${COLORS.cream}F2`, paddingHorizontal: 18, paddingTop: 10 },
});
