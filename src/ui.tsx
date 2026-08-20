import { LinearGradient } from "expo-linear-gradient";
import * as Haptics from "expo-haptics";
import { ReactNode } from "react";
import {
  Pressable,
  StyleSheet,
  Text,
  View,
  type StyleProp,
  type ViewStyle,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { colors, radius, space, type } from "./theme";

export function tap() {
  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => undefined);
}

export function PrimaryButton({
  label,
  onPress,
  disabled,
  style,
}: {
  label: string;
  onPress: () => void;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
}) {
  return (
    <Pressable
      onPress={() => {
        if (disabled) return;
        tap();
        onPress();
      }}
      style={({ pressed }) => [
        styles.cta,
        disabled && styles.ctaDisabled,
        pressed && !disabled && { transform: [{ scale: 0.985 }], opacity: 0.92 },
        style,
      ]}
    >
      <Text style={[styles.ctaText, disabled && styles.ctaTextDisabled]}>{label}</Text>
    </Pressable>
  );
}

export function OptionCard({
  label,
  sub,
  left,
  selected,
  onPress,
}: {
  label: string;
  sub?: string;
  left?: ReactNode;
  selected: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable
      onPress={() => {
        tap();
        onPress();
      }}
      style={[styles.option, selected && styles.optionOn]}
    >
      {left ? <View style={styles.optionLeft}>{left}</View> : null}
      <View style={{ flex: 1 }}>
        <Text style={styles.optionLabel}>{label}</Text>
        {sub ? <Text style={styles.optionSub}>{sub}</Text> : null}
      </View>
      <View style={[styles.radio, selected && styles.radioOn]}>
        {selected ? <Text style={styles.check}>✓</Text> : null}
      </View>
    </Pressable>
  );
}

export function ProgressHeader({
  progress,
  onBack,
  right,
}: {
  progress: number;
  onBack: () => void;
  right?: ReactNode;
}) {
  return (
    <View style={styles.header}>
      <Pressable onPress={onBack} hitSlop={10} style={styles.back}>
        <Text style={styles.backIcon}>‹</Text>
      </Pressable>
      <View style={styles.track}>
        <LinearGradient
          colors={["#E85D04", "#FFB703", "#FFE566"]}
          start={{ x: 0, y: 0.5 }}
          end={{ x: 1, y: 0.5 }}
          style={[styles.fill, { width: `${Math.max(10, progress * 100)}%` }]}
        />
      </View>
      {right ?? <View style={{ width: 36 }} />}
    </View>
  );
}

export function Screen({
  children,
  footer,
  progress,
  onBack,
  right,
  padded = true,
}: {
  children: ReactNode;
  footer?: ReactNode;
  progress?: number;
  onBack?: () => void;
  right?: ReactNode;
  padded?: boolean;
}) {
  const insets = useSafeAreaInsets();
  return (
    <View style={[styles.screen, { paddingTop: insets.top + 6, paddingBottom: insets.bottom + 10 }]}>
      {progress != null && onBack ? (
        <ProgressHeader progress={progress} onBack={onBack} right={right} />
      ) : null}
      <View style={[styles.body, padded && { paddingHorizontal: space.screen }]}>
        {children}
      </View>
      {footer ? <View style={{ paddingHorizontal: space.screen, paddingTop: 8 }}>{footer}</View> : null}
    </View>
  );
}

export function Title({ children }: { children: ReactNode }) {
  return <Text style={type.title}>{children}</Text>;
}

export function Subtitle({ children, style }: { children: ReactNode; style?: object }) {
  return <Text style={[type.subtitle, { marginTop: 8 }, style]}>{children}</Text>;
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  body: { flex: 1 },
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingHorizontal: space.screen,
    marginBottom: 18,
  },
  back: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.card,
    alignItems: "center",
    justifyContent: "center",
  },
  backIcon: { fontSize: 28, lineHeight: 30, color: colors.text, marginTop: -2 },
  track: {
    flex: 1,
    height: 6,
    borderRadius: 99,
    backgroundColor: colors.track,
    overflow: "hidden",
  },
  fill: { height: "100%", borderRadius: 99 },
  cta: {
    height: 56,
    borderRadius: radius.pill,
    backgroundColor: colors.black,
    alignItems: "center",
    justifyContent: "center",
  },
  ctaDisabled: { backgroundColor: "#D8D8DC" },
  ctaText: { color: colors.white, fontSize: 17, fontWeight: "700" },
  ctaTextDisabled: { color: "#FFFFFF", opacity: 0.85 },
  option: {
    minHeight: 56,
    borderRadius: 14,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: "#EDEDED",
    paddingHorizontal: 16,
    paddingVertical: 16,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginBottom: 10,
  },
  optionOn: {
    backgroundColor: colors.white,
    borderWidth: 2,
    borderColor: colors.black,
    paddingVertical: 14,
  },
  optionLeft: { marginRight: 2 },
  optionLabel: { fontSize: 17, fontWeight: "600", color: colors.text },
  optionSub: { fontSize: 13, color: colors.muted, marginTop: 2 },
  radio: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: "#D1D1D6",
    alignItems: "center",
    justifyContent: "center",
  },
  radioOn: { backgroundColor: colors.black, borderColor: colors.black },
  check: { color: colors.white, fontSize: 13, fontWeight: "800" },
});
