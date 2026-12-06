import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { LinearGradient } from "expo-linear-gradient";
import { useEffect, useState } from "react";
import { Animated, Pressable, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Mascot } from "@/components/mascot";
import { COLORS, FONTS, RADIUS, SHADOW } from "@/constants/jonaki";

export default function LevelCompleteScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [stars] = useState(() => [0, 1, 2].map(() => new Animated.Value(0)));

  useEffect(() => {
    AsyncStorage.setItem("jonaki.lesson1.complete", "true");
    stars.forEach((star, index) => {
      Animated.sequence([
        Animated.delay(index * 220),
        Animated.spring(star, { toValue: 1, friction: 5, tension: 70, useNativeDriver: true }),
      ]).start();
    });
    const timer = setTimeout(() => router.replace("/map"), 3000);
    return () => clearTimeout(timer);
  }, [router, stars]);

  return (
    <LinearGradient colors={[COLORS.peach, COLORS.brightYellow, COLORS.cream]} locations={[0, 0.62, 1]} style={styles.screen}>
      <StatusBar style="dark" />
      <View style={[styles.content, { paddingTop: Math.max(insets.top, 24), paddingBottom: Math.max(insets.bottom, 18) }]}>
        <View style={[styles.confetti, styles.confettiOne]} />
        <View style={[styles.confetti, styles.confettiTwo]} />
        <View style={[styles.confetti, styles.confettiThree]} />
        <View style={[styles.confetti, styles.confettiFour]} />
        <View style={[styles.confetti, styles.confettiFive]} />

        <View style={styles.headingBlock}><Text style={styles.headingBn}>চমৎকার!</Text><Text style={styles.headingEn}>You found the light!</Text></View>
        <View style={styles.mascotStage}><View style={styles.mascotGlow} /><Mascot state="celebrating" size={255} accessibilityLabel="Celebrating Jonaki firefly" /></View>
        <Text style={styles.messageBn}>তুমি আজ দারুণ শিখেছ।</Text>
        <Text style={styles.messageEn}>You learned something wonderful today.</Text>

        <View style={styles.starsRow}>
          {stars.map((star, index) => (
            <Animated.View key={index} style={[styles.starWrap, { opacity: star, transform: [{ scale: star }] }]}><Text style={styles.star}>★</Text></Animated.View>
          ))}
        </View>
        <Text style={styles.starsLabelBn}>তিনটি তারা তোমার জন্য</Text>
        <Text style={styles.starsLabelEn}>Three stars for you</Text>

        <View style={styles.footer}>
          <Pressable onPress={() => router.replace("/map")} accessibilityRole="button" style={({ pressed }) => [styles.returnButton, pressed && styles.pressed]}><Text style={styles.returnBn}>মানচিত্রে ফিরি</Text><Text style={styles.returnEn}>Back to map</Text></Pressable>
          <Text style={styles.autoReturn}>আবার দেখা হবে / See you again</Text>
        </View>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  content: { flex: 1, alignItems: "center", paddingHorizontal: 22, position: "relative" },
  headingBlock: { alignItems: "center", marginTop: 20 },
  headingBn: { color: COLORS.deepPlum, fontFamily: FONTS.hindBold, fontSize: 42, lineHeight: 58 },
  headingEn: { color: COLORS.deepPlum, fontFamily: FONTS.nunitoExtraBold, fontSize: 20, lineHeight: 29, opacity: 0.82 },
  mascotStage: { width: 290, height: 290, alignItems: "center", justifyContent: "center", marginTop: 10 },
  mascotGlow: { position: "absolute", width: 255, height: 255, borderRadius: 128, backgroundColor: COLORS.cream, opacity: 0.48 },
  messageBn: { color: COLORS.deepPlum, fontFamily: FONTS.hindBold, fontSize: 20, lineHeight: 31, textAlign: "center" },
  messageEn: { color: COLORS.deepPlum, fontFamily: FONTS.nunitoSemiBold, fontSize: 15, lineHeight: 23, textAlign: "center", opacity: 0.78 },
  starsRow: { flexDirection: "row", gap: 13, marginTop: 20 },
  starWrap: { width: 62, height: 62, borderRadius: 31, backgroundColor: COLORS.cream, alignItems: "center", justifyContent: "center", ...SHADOW.card },
  star: { color: COLORS.brightYellow, fontFamily: FONTS.nunitoBlack, fontSize: 46, lineHeight: 56, textShadowColor: COLORS.peach, textShadowOffset: { width: 1, height: 2 }, textShadowRadius: 1 },
  starsLabelBn: { color: COLORS.deepPlum, fontFamily: FONTS.hindBold, fontSize: 16, lineHeight: 24, marginTop: 9 },
  starsLabelEn: { color: COLORS.deepPlum, fontFamily: FONTS.nunitoRegular, fontSize: 12, lineHeight: 17, opacity: 0.75 },
  footer: { marginTop: "auto", width: "100%", alignItems: "center" },
  returnButton: { minHeight: 60, width: "100%", borderRadius: RADIUS.button, backgroundColor: COLORS.cream, alignItems: "center", justifyContent: "center", ...SHADOW.card },
  returnBn: { color: COLORS.peach, fontFamily: FONTS.hindBold, fontSize: 20, lineHeight: 28 },
  returnEn: { color: COLORS.peach, fontFamily: FONTS.nunitoSemiBold, fontSize: 13, lineHeight: 19 },
  autoReturn: { color: COLORS.deepPlum, fontFamily: FONTS.nunitoRegular, fontSize: 11, lineHeight: 16, marginTop: 9, opacity: 0.7 },
  pressed: { opacity: 0.82, transform: [{ scale: 0.98 }] },
  confetti: { position: "absolute", width: 14, height: 26, borderRadius: 7, opacity: 0.85 },
  confettiOne: { backgroundColor: COLORS.skyBlue, top: 120, left: 30, transform: [{ rotate: "22deg" }] },
  confettiTwo: { backgroundColor: COLORS.rose, top: 205, right: 28, transform: [{ rotate: "-28deg" }] },
  confettiThree: { backgroundColor: COLORS.freshGreen, top: 350, left: 18, transform: [{ rotate: "-14deg" }] },
  confettiFour: { backgroundColor: COLORS.deepPlum, top: 420, right: 25, transform: [{ rotate: "28deg" }] },
  confettiFive: { backgroundColor: COLORS.lime, top: 84, right: 84, transform: [{ rotate: "-15deg" }] },
});
