import { useEffect, useState } from "react";
import { Animated, Easing, Image, StyleSheet, View } from "react-native";

export type MascotState =
  | "idle"
  | "correct"
  | "encouraging"
  | "thinking"
  | "celebrating";

type MascotProps = {
  state?: MascotState;
  size?: number;
  accessibilityLabel?: string;
};

export function Mascot({
  state = "idle",
  size = 120,
  accessibilityLabel = "Jonaki firefly mascot",
}: MascotProps) {
  const [scale] = useState(() => new Animated.Value(1));
  const [translateY] = useState(() => new Animated.Value(0));
  const [rotate] = useState(() => new Animated.Value(0));

  useEffect(() => {
    scale.stopAnimation();
    translateY.stopAnimation();
    rotate.stopAnimation();
    scale.setValue(1);
    translateY.setValue(0);
    rotate.setValue(0);

    if (state === "correct") {
      Animated.sequence([
        Animated.timing(scale, { toValue: 1.1, duration: 180, useNativeDriver: true }),
        Animated.spring(scale, { toValue: 1, useNativeDriver: true }),
      ]).start();
      return;
    }

    if (state === "celebrating") {
      Animated.loop(
        Animated.sequence([
          Animated.timing(scale, { toValue: 1.14, duration: 260, easing: Easing.out(Easing.back(1.4)), useNativeDriver: true }),
          Animated.timing(scale, { toValue: 1, duration: 360, easing: Easing.inOut(Easing.ease), useNativeDriver: true }),
        ]),
      ).start();
      return;
    }

    if (state === "thinking") {
      Animated.loop(
        Animated.sequence([
          Animated.timing(rotate, { toValue: 1, duration: 520, useNativeDriver: true }),
          Animated.timing(rotate, { toValue: -1, duration: 780, useNativeDriver: true }),
          Animated.timing(rotate, { toValue: 0, duration: 520, useNativeDriver: true }),
        ]),
      ).start();
      return;
    }

    Animated.loop(
      Animated.sequence([
        Animated.parallel([
          Animated.timing(scale, { toValue: state === "encouraging" ? 1.04 : 1.06, duration: 900, easing: Easing.inOut(Easing.ease), useNativeDriver: true }),
          Animated.timing(translateY, { toValue: -5, duration: 900, easing: Easing.inOut(Easing.ease), useNativeDriver: true }),
        ]),
        Animated.parallel([
          Animated.timing(scale, { toValue: 1, duration: 900, easing: Easing.inOut(Easing.ease), useNativeDriver: true }),
          Animated.timing(translateY, { toValue: 0, duration: 900, easing: Easing.inOut(Easing.ease), useNativeDriver: true }),
        ]),
      ]),
    ).start();

    return () => {
      scale.stopAnimation();
      translateY.stopAnimation();
      rotate.stopAnimation();
    };
  }, [rotate, scale, state, translateY]);

  const rotateStyle = rotate.interpolate({ inputRange: [-1, 0, 1], outputRange: ["-3deg", "0deg", "3deg"] });

  return (
    <View style={[styles.frame, { width: size, height: size }]}>
      <Animated.View style={{ transform: [{ scale }, { translateY }, { rotate: rotateStyle }] }}>
        <Image
          source={require("@/assets/images/jonaki-mascot.png")}
          accessibilityLabel={accessibilityLabel}
          resizeMode="contain"
          style={{ width: size, height: size }}
        />
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  frame: { alignItems: "center", justifyContent: "center" },
});
