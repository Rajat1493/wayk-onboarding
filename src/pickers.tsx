import { useEffect, useMemo, useRef, useState } from "react";
import {
  PanResponder,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import Svg, { Path } from "react-native-svg";
import { colors, radius } from "./theme";
import type { ClockTime } from "./store";

const ITEM = 44;

function fadeFor(dist: number) {
  if (dist < 0.45) return 1;
  if (dist < 1.35) return 0.45;
  if (dist < 2.35) return 0.2;
  return 0.08;
}

function WheelColumn({
  items,
  value,
  onChange,
  width,
}: {
  items: (string | number)[];
  value: string | number;
  onChange: (v: string | number) => void;
  width: number;
}) {
  const ref = useRef<ScrollView>(null);
  const index = Math.max(0, items.findIndex((i) => i === value));
  const [offset, setOffset] = useState(index * ITEM);

  useEffect(() => {
    ref.current?.scrollTo({ y: index * ITEM, animated: false });
    setOffset(index * ITEM);
  }, [index]);

  return (
    <View style={{ width, height: ITEM * 5, overflow: "hidden" }}>
      <ScrollView
        ref={ref}
        showsVerticalScrollIndicator={false}
        snapToInterval={ITEM}
        decelerationRate="fast"
        contentContainerStyle={{ paddingVertical: ITEM * 2 }}
        scrollEventThrottle={16}
        onScroll={(e) => setOffset(e.nativeEvent.contentOffset.y)}
        onMomentumScrollEnd={(e) => {
          const i = Math.round(e.nativeEvent.contentOffset.y / ITEM);
          const next = items[Math.max(0, Math.min(items.length - 1, i))];
          if (next !== undefined) onChange(next);
        }}
      >
        {items.map((item, i) => {
          const dist = Math.abs(i - offset / ITEM);
          const on = dist < 0.5;
          return (
            <View key={String(item)} style={styles.item}>
              <Text style={[styles.itemText, on && styles.itemOn, { opacity: fadeFor(dist) }]}>
                {item}
              </Text>
            </View>
          );
        })}
      </ScrollView>
    </View>
  );
}

export function TimeWheel({
  value,
  onChange,
}: {
  value: ClockTime;
  onChange: (t: ClockTime) => void;
}) {
  const hours = useMemo(() => Array.from({ length: 12 }, (_, i) => i + 1), []);
  const minutes = useMemo(() => Array.from({ length: 60 }, (_, i) => i), []);

  return (
    <View>
      <Text style={styles.big}>{`${value.hour}:${String(value.minute).padStart(2, "0")} ${value.period}`}</Text>
      <View style={styles.wheel}>
        <View style={styles.highlight} pointerEvents="none" />
        <WheelColumn
          width={72}
          items={hours}
          value={value.hour}
          onChange={(h) => onChange({ ...value, hour: Number(h) })}
        />
        <WheelColumn
          width={72}
          items={minutes.map((m) => String(m).padStart(2, "0"))}
          value={String(value.minute).padStart(2, "0")}
          onChange={(m) => onChange({ ...value, minute: Number(m) })}
        />
        <WheelColumn
          width={72}
          items={["AM", "PM"]}
          value={value.period}
          onChange={(p) => onChange({ ...value, period: p as "AM" | "PM" })}
        />
      </View>
    </View>
  );
}

export function SignaturePad({
  onSigned,
  locked,
}: {
  onSigned: (signed: boolean) => void;
  locked: boolean;
}) {
  const [d, setD] = useState("");
  const drawing = useRef("");

  const pan = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: () => true,
      onPanResponderGrant: (e) => {
        const { locationX, locationY } = e.nativeEvent;
        drawing.current += `M ${locationX} ${locationY}`;
        setD(drawing.current);
      },
      onPanResponderMove: (e) => {
        const { locationX, locationY } = e.nativeEvent;
        drawing.current += ` L ${locationX} ${locationY}`;
        setD(drawing.current);
        onSigned(true);
      },
    })
  ).current;

  return (
    <View style={[styles.pad, locked && styles.padOn]} {...pan.panHandlers}>
      {locked ? <Text style={styles.locked}>COMMITMENT LOCKED</Text> : (
        <View style={{ alignItems: "center" }}>
          <Text style={styles.hint}>Sign here</Text>
          <Text style={styles.hintSub}>your commitment to wake up</Text>
        </View>
      )}
      <Svg style={StyleSheet.absoluteFill}>
        <Path d={d} stroke="#111" strokeWidth={3} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </Svg>
      {!locked ? <View style={styles.signLine} /> : null}
      {locked ? (
        <View style={styles.ok}>
          <Text style={{ color: "white", fontWeight: "800", fontSize: 22 }}>✓</Text>
        </View>
      ) : null}
      {d && !locked ? (
        <Pressable
          style={styles.clear}
          onPress={() => {
            drawing.current = "";
            setD("");
            onSigned(false);
          }}
        >
          <Text style={{ color: colors.muted, fontSize: 12 }}>Clear</Text>
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  big: {
    fontSize: 42,
    fontWeight: "800",
    textAlign: "center",
    marginTop: 28,
    marginBottom: 8,
    letterSpacing: -1,
  },
  wheel: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    height: ITEM * 5,
  },
  highlight: {
    position: "absolute",
    left: 10,
    right: 10,
    top: ITEM * 2,
    height: ITEM,
    backgroundColor: "rgba(118,118,128,0.12)",
    borderRadius: 12,
  },
  item: { height: ITEM, alignItems: "center", justifyContent: "center" },
  itemText: { fontSize: 22, color: "#111", fontWeight: "600" },
  itemOn: { fontWeight: "800", fontSize: 24 },
  pad: {
    height: 220,
    borderRadius: 24,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: "#EDEDED",
    marginTop: 28,
    overflow: "hidden",
    alignItems: "center",
    justifyContent: "center",
  },
  padOn: { borderColor: colors.green, borderWidth: 2, shadowColor: colors.green, shadowOpacity: 0.25, shadowRadius: 16 },
  hint: { color: "#D0D0D0", fontSize: 22, fontWeight: "800" },
  hintSub: { color: "#E0E0E0", fontSize: 13, marginTop: 4 },
  locked: { color: "#D7F5E1", fontSize: 13, fontWeight: "800", letterSpacing: 1.2 },
  ok: {
    position: "absolute",
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: colors.green,
    alignItems: "center",
    justifyContent: "center",
  },
  clear: { position: "absolute", right: 14, bottom: 12 },
  signLine: {
    position: "absolute",
    left: 28,
    right: 28,
    bottom: 36,
    height: 1,
    backgroundColor: "#E5E5EA",
  },
});
