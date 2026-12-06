import { Pressable, StyleSheet, Text, View } from "react-native";
import { COLORS, FONTS, RADIUS } from "@/constants/jonaki";

type BilingualTextProps = {
  bengali: string;
  english: string;
  size?: "body" | "heading";
  align?: "left" | "center";
};

export function BilingualText({ bengali, english, size = "body", align = "left" }: BilingualTextProps) {
  return (
    <View style={{ alignItems: align === "center" ? "center" : "flex-start" }}>
      <Text style={[styles.bengali, size === "heading" && styles.bengaliHeading, { textAlign: align }]}>{bengali}</Text>
      <Text style={[styles.english, size === "heading" && styles.englishHeading, { textAlign: align }]}>{english}</Text>
    </View>
  );
}

type PrimaryButtonProps = {
  bengali: string;
  english?: string;
  onPress: () => void;
  disabled?: boolean;
  tone?: "peach" | "blue" | "olive";
};

export function PrimaryButton({ bengali, english, onPress, disabled = false, tone = "peach" }: PrimaryButtonProps) {
  const backgroundColor = tone === "blue" ? COLORS.skyBlue : tone === "olive" ? COLORS.olive : COLORS.peach;
  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [styles.button, { backgroundColor, opacity: disabled ? 0.45 : pressed ? 0.88 : 1 }]}
    >
      <Text style={styles.buttonBengali}>{bengali}</Text>
      {english ? <Text style={styles.buttonEnglish}>{english}</Text> : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  bengali: { color: COLORS.deepPlum, fontFamily: FONTS.hindRegular, fontSize: 20, lineHeight: 32 },
  bengaliHeading: { fontFamily: FONTS.hindBold, fontSize: 26, lineHeight: 38 },
  english: { color: COLORS.olive, fontFamily: FONTS.nunitoRegular, fontSize: 15, lineHeight: 24 },
  englishHeading: { fontFamily: FONTS.nunitoSemiBold, fontSize: 17, lineHeight: 25 },
  button: { minHeight: 60, borderRadius: RADIUS.button, alignItems: "center", justifyContent: "center", paddingHorizontal: 20 },
  buttonBengali: { color: COLORS.cream, fontFamily: FONTS.hindBold, fontSize: 20, lineHeight: 27 },
  buttonEnglish: { color: COLORS.cream, fontFamily: FONTS.nunitoSemiBold, fontSize: 13, lineHeight: 18, opacity: 0.9 },
});
