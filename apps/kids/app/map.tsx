import AsyncStorage from "@react-native-async-storage/async-storage";
import { MaterialIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useEffect, useState } from "react";
import { Image, Pressable, ScrollView, StyleSheet, Text, useWindowDimensions, View } from "react-native";
import Svg, { Path } from "react-native-svg";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { COLORS, FONTS, RADIUS, SHADOW } from "@/constants/jonaki";

const nodes = [
  { id: 1, top: 600, left: 0.16, titleBn: "শুনে দেখি", titleEn: "Listen", status: "completed" as const, color: COLORS.peach },
  { id: 2, top: 470, left: 0.72, titleBn: "ছবি দেখি", titleEn: "Pictures", status: "current" as const, color: COLORS.brightYellow },
  { id: 3, top: 340, left: 0.27, titleBn: "শব্দ খুঁজি", titleEn: "Sounds", status: "locked" as const, color: COLORS.skyBlue },
  { id: 4, top: 212, left: 0.68, titleBn: "গুনে দেখি", titleEn: "Counting", status: "locked" as const, color: COLORS.blushPink },
  { id: 5, top: 84, left: 0.36, titleBn: "আলোর পথ", titleEn: "Light Path", status: "locked" as const, color: COLORS.lime },
];

export default function HomeMapScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const [childName, setChildName] = useState("বন্ধু");

  useEffect(() => {
    AsyncStorage.getItem("jonaki.profile").then((stored) => {
      if (!stored) return;
      try {
        const profile = JSON.parse(stored) as { name?: string };
        if (profile.name) setChildName(profile.name);
      } catch {
        setChildName("বন্ধু");
      }
    });
  }, []);

  return (
    <View style={styles.screen}>
      <StatusBar style="dark" />
      <ScrollView contentContainerStyle={{ paddingBottom: Math.max(insets.bottom, 18) + 86 }} showsVerticalScrollIndicator={false}>
        <View style={[styles.topArea, { paddingTop: Math.max(insets.top, 14) + 12 }]}>
          <View style={styles.topRow}>
            <View>
              <Text style={styles.greetingBn}>হ্যালো, {childName}!</Text>
              <Text style={styles.greetingEn}>Your learning adventure</Text>
            </View>
            <View style={styles.fireflyBadge}>
              <Image source={require("@/assets/images/jonaki-mascot.png")} resizeMode="contain" style={styles.fireflySmall} />
            </View>
          </View>
          <View style={styles.chapterCard}>
            <View style={styles.chapterIcon}><MaterialIcons name="park" size={28} color={COLORS.deepPlum} /></View>
            <View style={styles.chapterCopy}>
              <Text style={styles.chapterBn}>জঙ্গলের শুরু</Text>
              <Text style={styles.chapterEn}>The Jungle Begins</Text>
            </View>
            <View style={styles.chapterPill}><Text style={styles.chapterPillText}>১</Text></View>
          </View>
        </View>

        <View style={[styles.mapCanvas, { minHeight: 720, width }]}>
          <View style={styles.sun} />
          <View style={[styles.leaf, styles.leafOne]} />
          <View style={[styles.leaf, styles.leafTwo]} />
          <View style={[styles.bush, styles.bushOne]} />
          <View style={[styles.bush, styles.bushTwo]} />
          <View style={[styles.tree, styles.treeOne]}><View style={styles.treeTop} /><View style={styles.treeTrunk} /></View>
          <View style={[styles.tree, styles.treeTwo]}><View style={styles.treeTop} /><View style={styles.treeTrunk} /></View>
          <Svg width={width} height={720} style={StyleSheet.absoluteFill} pointerEvents="none">
            <Path
              d={`M ${width * 0.18} 654 C ${width * 0.82} 594, ${width * 0.82} 548, ${width * 0.72} 524 C ${width * 0.34} 450, ${width * 0.22} 414, ${width * 0.3} 374 C ${width * 0.54} 312, ${width * 0.76} 314, ${width * 0.67} 260 C ${width * 0.56} 205, ${width * 0.25} 228, ${width * 0.38} 120`}
              fill="none"
              stroke={COLORS.deepPlum}
              strokeWidth={4}
              strokeDasharray="2 13"
              strokeLinecap="round"
              opacity={0.78}
            />
          </Svg>

          {nodes.map((node) => {
            const left = width * node.left - 38;
            return (
              <Pressable
                key={node.id}
                onPress={() => node.status === "current" && router.push("/lesson")}
                accessibilityRole="button"
                accessibilityLabel={`${node.titleBn}, ${node.titleEn}`}
                style={[styles.node, { top: node.top, left }, node.status === "current" && styles.nodeCurrent]}
              >
                {node.status === "current" ? <Image source={require("@/assets/images/jonaki-mascot.png")} resizeMode="contain" style={styles.nodeMascot} /> : null}
                <View style={[styles.nodeCircle, { backgroundColor: node.status === "locked" ? `${COLORS.olive}A8` : node.color }]}>
                  {node.status === "completed" ? <MaterialIcons name="check" size={28} color={COLORS.deepPlum} /> : node.status === "locked" ? <MaterialIcons name="lock" size={23} color={COLORS.deepPlum} /> : <MaterialIcons name="play-arrow" size={32} color={COLORS.deepPlum} />}
                </View>
                <View style={styles.nodeLabel}><Text style={styles.nodeBn}>{node.titleBn}</Text><Text style={styles.nodeEn}>{node.titleEn}</Text></View>
              </Pressable>
            );
          })}

          <View style={styles.mapSign}><Text style={styles.mapSignBn}>চলো, শিখি!</Text><Text style={styles.mapSignEn}>Let&apos;s learn!</Text></View>
        </View>
      </ScrollView>

      <View style={[styles.bottomNav, { paddingBottom: Math.max(insets.bottom, 10) }]}>
        <Pressable style={styles.navItem} accessibilityRole="button"><MaterialIcons name="home" size={25} color={COLORS.peach} /><Text style={[styles.navText, { color: COLORS.peach }]}>শুরু</Text><Text style={[styles.navTextEn, { color: COLORS.peach }]}>Home</Text></Pressable>
        <Pressable style={styles.navItem} accessibilityRole="button"><MaterialIcons name="auto-graph" size={25} color={COLORS.olive} /><Text style={styles.navText}>অগ্রগতি</Text><Text style={styles.navTextEn}>Progress</Text></Pressable>
        <Pressable style={styles.navItem} accessibilityRole="button"><MaterialIcons name="settings" size={25} color={COLORS.olive} /><Text style={styles.navText}>সেটিংস</Text><Text style={styles.navTextEn}>Settings</Text></Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: COLORS.cream },
  topArea: { backgroundColor: COLORS.cream, paddingHorizontal: 18, paddingBottom: 14 },
  topRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  greetingBn: { color: COLORS.deepPlum, fontFamily: FONTS.hindBold, fontSize: 23, lineHeight: 34 },
  greetingEn: { color: COLORS.olive, fontFamily: FONTS.nunitoRegular, fontSize: 14, lineHeight: 21 },
  fireflyBadge: { width: 58, height: 58, borderRadius: 29, backgroundColor: COLORS.brightYellow, alignItems: "center", justifyContent: "center" },
  fireflySmall: { width: 49, height: 49 },
  chapterCard: { marginTop: 15, minHeight: 75, borderRadius: RADIUS.card, backgroundColor: COLORS.blushPink, padding: 10, flexDirection: "row", alignItems: "center", ...SHADOW.card },
  chapterIcon: { width: 54, height: 54, borderRadius: 27, backgroundColor: COLORS.freshGreen, alignItems: "center", justifyContent: "center" },
  chapterCopy: { flex: 1, marginLeft: 12 },
  chapterBn: { color: COLORS.deepPlum, fontFamily: FONTS.hindBold, fontSize: 18, lineHeight: 26 },
  chapterEn: { color: COLORS.deepPlum, fontFamily: FONTS.nunitoSemiBold, fontSize: 13, lineHeight: 19, opacity: 0.76 },
  chapterPill: { minWidth: 32, height: 32, borderRadius: 16, backgroundColor: COLORS.cream, alignItems: "center", justifyContent: "center" },
  chapterPillText: { color: COLORS.deepPlum, fontFamily: FONTS.nunitoBlack, fontSize: 17 },
  mapCanvas: { backgroundColor: COLORS.freshGreen, overflow: "hidden", position: "relative" },
  sun: { position: "absolute", top: 40, right: 34, width: 68, height: 68, borderRadius: 34, backgroundColor: COLORS.brightYellow, opacity: 0.8 },
  leaf: { position: "absolute", backgroundColor: COLORS.lime, borderRadius: 100 },
  leafOne: { width: 110, height: 38, top: 110, left: -34, transform: [{ rotate: "-18deg" }] },
  leafTwo: { width: 92, height: 30, top: 176, right: -28, transform: [{ rotate: "24deg" }] },
  bush: { position: "absolute", width: 120, height: 55, borderRadius: 70, backgroundColor: COLORS.lime, opacity: 0.8 },
  bushOne: { bottom: 42, left: -34 },
  bushTwo: { bottom: 142, right: -30, backgroundColor: COLORS.olive },
  tree: { position: "absolute", alignItems: "center" },
  treeOne: { right: 10, top: 112 },
  treeTwo: { left: 8, bottom: 130, transform: [{ scale: 0.78 }] },
  treeTop: { width: 88, height: 80, borderRadius: 44, backgroundColor: COLORS.lime, borderWidth: 5, borderColor: COLORS.freshGreen },
  treeTrunk: { width: 14, height: 58, backgroundColor: COLORS.peach, marginTop: -6, borderRadius: 7 },
  node: { position: "absolute", width: 116, alignItems: "center" },
  nodeCurrent: { transform: [{ scale: 1.06 }] },
  nodeMascot: { width: 52, height: 52, position: "absolute", zIndex: 2, top: -48 },
  nodeCircle: { width: 76, height: 76, borderRadius: 38, borderWidth: 4, borderColor: COLORS.cream, alignItems: "center", justifyContent: "center", ...SHADOW.card },
  nodeLabel: { marginTop: 4, minWidth: 110, alignItems: "center", backgroundColor: `${COLORS.cream}E8`, borderRadius: 10, paddingVertical: 3, paddingHorizontal: 6 },
  nodeBn: { color: COLORS.deepPlum, fontFamily: FONTS.hindBold, fontSize: 15, lineHeight: 21 },
  nodeEn: { color: COLORS.olive, fontFamily: FONTS.nunitoSemiBold, fontSize: 11, lineHeight: 15 },
  mapSign: { position: "absolute", bottom: 22, alignSelf: "center", backgroundColor: COLORS.peach, borderWidth: 3, borderColor: COLORS.deepPlum, borderRadius: 18, paddingHorizontal: 18, paddingVertical: 8, transform: [{ rotate: "-3deg" }] },
  mapSignBn: { color: COLORS.cream, fontFamily: FONTS.hindBold, fontSize: 17, lineHeight: 24, textAlign: "center" },
  mapSignEn: { color: COLORS.cream, fontFamily: FONTS.nunitoSemiBold, fontSize: 11, lineHeight: 15, textAlign: "center" },
  bottomNav: { position: "absolute", bottom: 0, left: 0, right: 0, minHeight: 76, backgroundColor: COLORS.cream, borderTopWidth: 1, borderTopColor: `${COLORS.olive}44`, flexDirection: "row", justifyContent: "space-around", alignItems: "center", paddingTop: 7 },
  navItem: { minWidth: 84, minHeight: 50, alignItems: "center", justifyContent: "center" },
  navText: { color: COLORS.olive, fontFamily: FONTS.hindBold, fontSize: 13, lineHeight: 18 },
  navTextEn: { color: COLORS.olive, fontFamily: FONTS.nunitoRegular, fontSize: 10, lineHeight: 14 },
});
