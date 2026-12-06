import { MaterialIcons } from "@expo/vector-icons";
import * as Speech from "expo-speech";
import { useLocalSearchParams, useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useEffect, useMemo, useState } from "react";
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { PrimaryButton } from "@/components/bilingual";
import { Mascot } from "@/components/mascot";
import { COLORS, FONTS, RADIUS, SHADOW } from "@/constants/jonaki";
import { getLesson, type LearningPath } from "@/lib/lesson-engine";
import { loadProgress, recordExercise } from "@/lib/progress-store";

const mascotImage = require("@/assets/images/jonaki-mascot.png");

function asPath(value: string | string[] | undefined): LearningPath {
  return value === "en" ? "en" : "bn";
}

export default function LessonScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const params = useLocalSearchParams<{ path?: string; lessonId?: string }>();
  const path = asPath(params.path);
  const lesson = getLesson(path, typeof params.lessonId === "string" ? params.lessonId : undefined);
  const [exerciseIndex, setExerciseIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string>();
  const [choiceChecked, setChoiceChecked] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [gentleHint, setGentleHint] = useState(false);
  const exercise = lesson.exercises[exerciseIndex];
  const isLastExercise = exerciseIndex === lesson.exercises.length - 1;
  const primaryColor = path === "bn" ? COLORS.freshGreen : COLORS.skyBlue;

  useEffect(() => {
    loadProgress().catch(() => undefined);
    return () => { Speech.stop(); };
  }, []);

  const exerciseCount = lesson.exercises.length;
  const progressWidth = useMemo(() => `${((exerciseIndex + 1) / exerciseCount) * 100}%`, [exerciseIndex, exerciseCount]);

  function playAudio() {
    if (speaking) { Speech.stop(); setSpeaking(false); return; }
    setSpeaking(true);
    const text = path === "en" ? `${exercise.audioText?.en ?? exercise.prompt.en}. ${exercise.audioText?.bn ?? exercise.prompt.bn}` : `${exercise.audioText?.bn ?? exercise.prompt.bn}. ${exercise.audioText?.en ?? exercise.prompt.en}`;
    Speech.speak(text, { language: path === "en" ? "en-US" : "bn-BD", rate: 0.82, onDone: () => setSpeaking(false), onStopped: () => setSpeaking(false), onError: () => setSpeaking(false) });
  }

  async function advance() {
    const completed = exercise.type === "listen" || choiceChecked;
    if (!completed) { setGentleHint(true); return; }
    await recordExercise(path, lesson.id, exercise.id, true, isLastExercise);
    if (isLastExercise) { Speech.stop(); router.replace({ pathname: "/complete", params: { path, lessonId: lesson.id } }); return; }
    setExerciseIndex((value) => value + 1);
    setSelectedOption(undefined);
    setChoiceChecked(false);
    setGentleHint(false);
  }

  function checkChoice() {
    if (!selectedOption) { setGentleHint(true); return; }
    if (selectedOption === exercise.answerId) { setChoiceChecked(true); setGentleHint(false); return; }
    setGentleHint(true);
  }

  const actionBn = exercise.type === "choice" && !choiceChecked ? "উত্তর দেখি" : isLastExercise ? "শেষ করি" : "পরের দিকে";
  const actionEn = exercise.type === "choice" && !choiceChecked ? "Check answer" : isLastExercise ? "Finish" : "Next";

  return (
    <View style={styles.screen}>
      <StatusBar style="dark" />
      <ScrollView contentContainerStyle={{ paddingBottom: Math.max(insets.bottom, 18) + 96 }} showsVerticalScrollIndicator={false}>
        <View style={[styles.header, { paddingTop: Math.max(insets.top, 16) + 8 }]}>
          <Pressable onPress={() => router.back()} style={styles.backButton} accessibilityRole="button" accessibilityLabel="Back to map"><MaterialIcons name="arrow-back" size={24} color={COLORS.deepPlum} /></Pressable>
          <View style={styles.headerCopy}><Text style={styles.headerBn}>{lesson.title.bn}</Text><Text style={styles.headerEn}>{lesson.title.en}</Text></View>
          <View style={[styles.lessonMark, { backgroundColor: primaryColor }]}><Text style={styles.lessonMarkText}>{exerciseIndex + 1}</Text></View>
        </View>
        <View style={styles.progressTrack}><View style={[styles.progressFill, { width: progressWidth, backgroundColor: primaryColor }]} /></View>
        <View style={styles.stepCopy}><Text style={styles.stepBn}>ধাপ {exerciseIndex + 1} / {lesson.exercises.length}</Text><Text style={styles.stepEn}>Step {exerciseIndex + 1} of {lesson.exercises.length}</Text></View>
        <View style={styles.lessonCard}>
          <View style={[styles.illustrationWrap, { backgroundColor: path === "bn" ? COLORS.skyBlue : COLORS.blushPink }]}>
            <Image source={mascotImage} resizeMode="contain" style={styles.illustration} />
            <View style={styles.illustrationSun} /><View style={[styles.illustrationSpark, styles.sparkOne]} /><View style={[styles.illustrationSpark, styles.sparkTwo]} />
          </View>
          <View style={styles.lessonCopy}>
            <Text style={styles.objectiveBn}>{lesson.objective.bn}</Text><Text style={styles.objectiveEn}>{lesson.objective.en}</Text>
            <Text style={styles.promptBn}>{exercise.prompt.bn}</Text><Text style={styles.promptEn}>{exercise.prompt.en}</Text>
            {exercise.helper ? <><Text style={styles.helperBn}>{exercise.helper.bn}</Text><Text style={styles.helperEn}>{exercise.helper.en}</Text></> : null}
          </View>
          {exercise.type === "listen" ? (
            <Pressable onPress={playAudio} style={({ pressed }) => [styles.audioButton, speaking && styles.audioButtonActive, pressed && styles.pressed]} accessibilityRole="button" accessibilityLabel="Listen to this activity">
              <MaterialIcons name={speaking ? "stop" : "volume-up"} size={25} color={COLORS.cream} /><View><Text style={styles.audioBn}>{speaking ? "থামাই" : "শুনে দেখি"}</Text><Text style={styles.audioEn}>{speaking ? "Stop" : "Listen"}</Text></View>
            </Pressable>
          ) : (
            <View style={styles.options}>
              {exercise.options?.map((option) => { const selected = selectedOption === option.id; return <Pressable key={option.id} onPress={() => { setSelectedOption(option.id); setGentleHint(false); }} accessibilityRole="radio" accessibilityState={{ selected }} style={[styles.option, selected && { borderColor: primaryColor, backgroundColor: `${primaryColor}22` }]}><View style={[styles.optionDot, selected && { borderColor: primaryColor, backgroundColor: primaryColor }]} /><View style={styles.optionCopy}><Text style={styles.optionBn}>{option.label.bn}</Text><Text style={styles.optionEn}>{option.label.en}</Text></View></Pressable>; })}
            </View>
          )}
        </View>
        <View style={styles.mascotRow}><Mascot state={gentleHint ? "encouraging" : choiceChecked ? "correct" : "thinking"} size={82} /><View style={[styles.mascotBubble, gentleHint && styles.mascotBubbleHint]}><Text style={styles.mascotBubbleBn}>{gentleHint ? "আবার দেখি" : choiceChecked ? "দারুণ করেছ!" : "তুমি পারবে!"}</Text><Text style={styles.mascotBubbleEn}>{gentleHint ? "Let's look again" : choiceChecked ? "Great work!" : "You can do it!"}</Text></View></View>
      </ScrollView>
      <View style={[styles.footer, { paddingBottom: Math.max(insets.bottom, 12) }]}><PrimaryButton bengali={actionBn} english={actionEn} onPress={exercise.type === "choice" && !choiceChecked ? checkChoice : advance} tone={gentleHint ? "olive" : "peach"} /></View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: COLORS.cream }, header: { minHeight: 70, paddingHorizontal: 18, flexDirection: "row", alignItems: "center" }, backButton: { width: 48, height: 48, borderRadius: 24, backgroundColor: `${COLORS.olive}26`, alignItems: "center", justifyContent: "center" }, headerCopy: { flex: 1, marginLeft: 12 }, headerBn: { color: COLORS.deepPlum, fontFamily: FONTS.hindBold, fontSize: 20, lineHeight: 29 }, headerEn: { color: COLORS.olive, fontFamily: FONTS.nunitoRegular, fontSize: 13, lineHeight: 19 }, lessonMark: { width: 36, height: 36, borderRadius: 18, alignItems: "center", justifyContent: "center" }, lessonMarkText: { color: COLORS.deepPlum, fontFamily: FONTS.nunitoBlack, fontSize: 16 }, progressTrack: { height: 8, borderRadius: 4, backgroundColor: `${COLORS.olive}33`, marginHorizontal: 18, overflow: "hidden" }, progressFill: { height: "100%", borderRadius: 4 }, stepCopy: { flexDirection: "row", justifyContent: "space-between", paddingHorizontal: 20, marginTop: 7 }, stepBn: { color: COLORS.deepPlum, fontFamily: FONTS.hindRegular, fontSize: 14, lineHeight: 21 }, stepEn: { color: COLORS.olive, fontFamily: FONTS.nunitoRegular, fontSize: 12, lineHeight: 18 }, lessonCard: { margin: 18, backgroundColor: COLORS.cream, borderRadius: RADIUS.card, overflow: "hidden", ...SHADOW.card }, illustrationWrap: { minHeight: 230, alignItems: "center", justifyContent: "center", overflow: "hidden", position: "relative" }, illustrationSun: { position: "absolute", top: 28, right: 26, width: 54, height: 54, borderRadius: 27, backgroundColor: COLORS.brightYellow, opacity: 0.9 }, illustration: { width: 205, height: 205, zIndex: 2 }, illustrationSpark: { position: "absolute", width: 17, height: 17, borderRadius: 9, backgroundColor: COLORS.brightYellow, zIndex: 1 }, sparkOne: { top: 80, left: 38 }, sparkTwo: { bottom: 42, right: 45 }, lessonCopy: { padding: 18, paddingBottom: 12 }, objectiveBn: { color: COLORS.olive, fontFamily: FONTS.hindBold, fontSize: 15, lineHeight: 22 }, objectiveEn: { color: COLORS.olive, fontFamily: FONTS.nunitoSemiBold, fontSize: 12, lineHeight: 18, marginBottom: 12 }, promptBn: { color: COLORS.deepPlum, fontFamily: FONTS.hindBold, fontSize: 21, lineHeight: 33 }, promptEn: { color: COLORS.deepPlum, fontFamily: FONTS.nunitoSemiBold, fontSize: 17, lineHeight: 25, marginTop: 6 }, helperBn: { color: COLORS.olive, fontFamily: FONTS.hindRegular, fontSize: 15, lineHeight: 23, marginTop: 12 }, helperEn: { color: COLORS.olive, fontFamily: FONTS.nunitoRegular, fontSize: 13, lineHeight: 19 }, audioButton: { marginHorizontal: 18, marginBottom: 18, minHeight: 60, borderRadius: RADIUS.button, backgroundColor: COLORS.peach, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 10 }, audioButtonActive: { backgroundColor: COLORS.freshGreen }, audioBn: { color: COLORS.cream, fontFamily: FONTS.hindBold, fontSize: 17, lineHeight: 24 }, audioEn: { color: COLORS.cream, fontFamily: FONTS.nunitoRegular, fontSize: 12, lineHeight: 17, opacity: 0.9 }, options: { paddingHorizontal: 18, paddingBottom: 18, gap: 10 }, option: { minHeight: 62, borderWidth: 2, borderColor: `${COLORS.olive}88`, borderRadius: RADIUS.button, paddingHorizontal: 12, flexDirection: "row", alignItems: "center" }, optionDot: { width: 22, height: 22, borderRadius: 11, borderWidth: 2, borderColor: COLORS.olive }, optionCopy: { marginLeft: 12 }, optionBn: { color: COLORS.deepPlum, fontFamily: FONTS.hindBold, fontSize: 18, lineHeight: 26 }, optionEn: { color: COLORS.olive, fontFamily: FONTS.nunitoRegular, fontSize: 12, lineHeight: 17 }, pressed: { opacity: 0.84, transform: [{ scale: 0.98 }] }, mascotRow: { flexDirection: "row", alignItems: "center", paddingHorizontal: 28, marginTop: 2 }, mascotBubble: { marginLeft: 8, backgroundColor: COLORS.blushPink, borderRadius: 15, paddingHorizontal: 13, paddingVertical: 8, flex: 1 }, mascotBubbleHint: { backgroundColor: `${COLORS.olive}55` }, mascotBubbleBn: { color: COLORS.deepPlum, fontFamily: FONTS.hindBold, fontSize: 16, lineHeight: 23 }, mascotBubbleEn: { color: COLORS.olive, fontFamily: FONTS.nunitoRegular, fontSize: 12, lineHeight: 17 }, footer: { position: "absolute", left: 0, right: 0, bottom: 0, backgroundColor: `${COLORS.cream}F2`, paddingHorizontal: 18, paddingTop: 10 },
});
