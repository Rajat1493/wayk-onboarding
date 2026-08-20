import { LinearGradient } from "expo-linear-gradient";
import { useEffect, useRef } from "react";
import { Animated, Easing, StyleSheet, Text, useWindowDimensions, View } from "react-native";
import { useOnboarding } from "./store";
import { PrimaryButton } from "./ui";
import { type } from "./theme";

const STAR = [
  { l: "8%", t: "11%", s: 4 },
  { l: "22%", t: "7%", s: 3 },
  { l: "38%", t: "15%", s: 5 },
  { l: "52%", t: "6%", s: 3 },
  { l: "68%", t: "12%", s: 4 },
  { l: "82%", t: "8%", s: 3 },
  { l: "14%", t: "24%", s: 3 },
  { l: "44%", t: "22%", s: 4 },
  { l: "74%", t: "20%", s: 3 },
];

export function IntroScreen() {
  const { next } = useOnboarding();
  const { height } = useWindowDimensions();
  const t = useRef(new Animated.Value(0)).current;
  const shown = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.sequence([
      Animated.timing(t, {
        toValue: 1,
        duration: 2400,
        easing: Easing.inOut(Easing.cubic),
        useNativeDriver: false,
      }),
      Animated.timing(shown, { toValue: 1, duration: 420, useNativeDriver: true }),
    ]).start();
  }, [shown, t]);

  const sunY = t.interpolate({
    inputRange: [0, 1],
    outputRange: [height * 0.42, -height * 0.02],
  });
  const nightOp = t.interpolate({ inputRange: [0, 0.55, 1], outputRange: [1, 0.35, 0] });
  const dawnOp = t.interpolate({ inputRange: [0, 0.35, 0.85, 1], outputRange: [0, 0.55, 1, 0.2] });
  const creamOp = t.interpolate({ inputRange: [0.55, 1], outputRange: [0, 1] });
  const starOp = t.interpolate({ inputRange: [0, 0.45, 0.8], outputRange: [1, 0.45, 0] });
  const glow = t.interpolate({ inputRange: [0, 1], outputRange: [0.15, 0.55] });
  const sunOp = t.interpolate({ inputRange: [0.7, 1], outputRange: [1, 0] });

  return (
    <View style={styles.root}>
      <Animated.View style={[StyleSheet.absoluteFill, { opacity: nightOp }]}>
        <LinearGradient
          colors={["#1a1038", "#2a1658", "#4a2068"]}
          style={StyleSheet.absoluteFill}
        />
      </Animated.View>
      <Animated.View style={[StyleSheet.absoluteFill, { opacity: dawnOp }]}>
        <LinearGradient
          colors={["#7a3a88", "#e07858", "#f6c48a"]}
          style={StyleSheet.absoluteFill}
        />
      </Animated.View>
      <Animated.View style={[StyleSheet.absoluteFill, { opacity: creamOp }]}>
        <LinearGradient
          colors={["#FFF8F0", "#F6F1E8"]}
          style={StyleSheet.absoluteFill}
        />
      </Animated.View>

      <Animated.View pointerEvents="none" style={[StyleSheet.absoluteFill, { opacity: starOp }]}>
        {STAR.map((s, i) => (
          <View
            key={i}
            style={[
              styles.star,
              { left: s.l as never, top: s.t as never, width: s.s, height: s.s, borderRadius: s.s / 2 },
            ]}
          />
        ))}
      </Animated.View>

      <Animated.View
        pointerEvents="none"
        style={[styles.sunWrap, { opacity: sunOp, transform: [{ translateY: sunY }] }]}
      >
        <Animated.View style={[styles.halo, { opacity: glow }]} />
        <View style={styles.sun} />
      </Animated.View>

      <Animated.View style={[styles.copy, { opacity: shown }]}>
        <Text style={styles.title}>Become a{"\n"}morning person</Text>
      </Animated.View>
      <Animated.View style={[styles.cta, { opacity: shown }]}>
        <PrimaryButton label="Let's go" onPress={next} />
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#1a1038" },
  star: { position: "absolute", backgroundColor: "#fff" },
  sunWrap: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: "18%",
    alignItems: "center",
  },
  halo: {
    position: "absolute",
    width: 280,
    height: 280,
    borderRadius: 140,
    backgroundColor: "#ffd27a",
    top: -70,
  },
  sun: {
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: "#ffb020",
  },
  copy: { flex: 1, justifyContent: "flex-end", paddingHorizontal: 28, paddingBottom: 28 },
  title: { ...type.title, fontSize: 42, lineHeight: 48, letterSpacing: -1.2 },
  cta: { paddingHorizontal: 22, paddingBottom: 28 },
});
