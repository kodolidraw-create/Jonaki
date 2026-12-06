import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useEffect } from "react";
import { StyleSheet, Text, View } from "react-native";

import { Mascot } from "@/components/mascot";
import { COLORS, FONTS } from "@/constants/jonaki";

export default function SplashScreen() {
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(async () => {
      const profile = await AsyncStorage.getItem("jonaki.profile");
      router.replace(profile ? "/map" : "/onboarding");
    }, 2000);
    return () => clearTimeout(timer);
  }, [router]);

  return (
    <View style={styles.screen}>
      <StatusBar style="light" />
      <View style={styles.glow} />
      <Mascot state="idle" size={250} accessibilityLabel="জোনাকি firefly mascot" />
      <Text style={styles.nameBn}>জোনাকি</Text>
      <Text style={styles.nameEn}>Jonaki Kids</Text>
      <Text style={styles.tagline}>আলো জ্বালো, শেখা শুরু হোক</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: COLORS.deepPlum, alignItems: "center", justifyContent: "center", padding: 24 },
  glow: { position: "absolute", width: 260, height: 260, borderRadius: 130, backgroundColor: COLORS.brightYellow, opacity: 0.12 },
  nameBn: { color: COLORS.cream, fontFamily: FONTS.hindBold, fontSize: 42, lineHeight: 58, marginTop: 6 },
  nameEn: { color: COLORS.cream, fontFamily: FONTS.nunitoSemiBold, fontSize: 18, lineHeight: 26, opacity: 0.82 },
  tagline: { color: COLORS.blushPink, fontFamily: FONTS.hindRegular, fontSize: 16, lineHeight: 26, marginTop: 18 },
});
