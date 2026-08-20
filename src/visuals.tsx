import { useMemo, useState, type ReactNode } from "react";
import { StyleSheet, Text, View } from "react-native";
import Svg, {
  Circle,
  Defs,
  Ellipse,
  G,
  Line,
  LinearGradient as SvgGrad,
  Path,
  Rect,
  Stop,
  Text as SvgText,
} from "react-native-svg";
import { colors } from "./theme";

function Wreath({ flip }: { flip?: boolean }) {
  return (
    <Svg width={36} height={42} viewBox="0 0 36 42" style={flip ? { transform: [{ scaleX: -1 }] } : undefined}>
      <Path
        d="M22 4 C 10 10, 6 20, 8 30 C 10 36, 16 40, 22 40 C 16 34, 14 24, 18 14 C 20 10, 22 6, 22 4 Z"
        fill="none"
        stroke="#6B6B6B"
        strokeWidth="1.6"
      />
      <Path d="M18 8 C 14 12, 13 16, 14 20" fill="none" stroke="#6B6B6B" strokeWidth="1.2" />
      <Path d="M16 22 C 13 26, 13 30, 15 34" fill="none" stroke="#6B6B6B" strokeWidth="1.2" />
      <Circle cx="20" cy="12" r="1.4" fill="#6B6B6B" />
      <Circle cx="16" cy="22" r="1.4" fill="#6B6B6B" />
      <Circle cx="17" cy="32" r="1.4" fill="#6B6B6B" />
    </Svg>
  );
}

export function LaurelStars() {
  return (
    <View style={{ alignItems: "center" }}>
      <View style={{ flexDirection: "row", alignItems: "center", gap: 6 }}>
        <Wreath />
        <Text style={{ fontSize: 20, letterSpacing: 3, color: "#E8B923" }}>★★★★★</Text>
        <Wreath flip />
      </View>
      <Text style={{ fontSize: 18, fontWeight: "800", marginTop: 8, color: colors.text }}>4.8 out of 5</Text>
      <Text style={{ fontSize: 13, color: colors.muted, marginTop: 4 }}>35,000+ App Store ratings</Text>
    </View>
  );
}

export function SunMascot({ size = 88 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 64 64">
      <Circle cx="32" cy="32" r="32" fill="#F5A524" />
      <Circle cx="32" cy="32" r="18" fill="#FFD34D" />
      <Circle cx="26" cy="28" r="3.2" fill="#111" />
      <Circle cx="38" cy="28" r="3.2" fill="#111" />
      <Circle cx="25" cy="27" r="1" fill="#fff" />
      <Circle cx="37" cy="27" r="1" fill="#fff" />
      <Path d="M24 36c3.5 5 12.5 5 16 0" fill="none" stroke="#111" strokeWidth="2.4" strokeLinecap="round" />
    </Svg>
  );
}

/** Drawn flags — emoji flags often render blank on Android emulators. */
export function FlagIcon({ id, size = 22 }: { id: string; size?: number }) {
  const w = Math.round(size * 1.4);
  const h = size;
  const wrap = [styles.flag, { width: w, height: h }] as const;
  if (id === "US") {
    return (
      <View style={wrap}>
        <View style={{ flex: 1, backgroundColor: "#B22234" }}>
          {[0, 1, 2, 3].map((i) => (
            <View key={i} style={{ flex: 1, backgroundColor: i % 2 ? "#fff" : "#B22234" }} />
          ))}
          <View style={{ position: "absolute", width: "42%", height: "55%", backgroundColor: "#3C3B6E" }} />
        </View>
      </View>
    );
  }
  const stripes: Record<string, string[]> = {
    FR: ["#0055A4", "#fff", "#EF4135"],
    IT: ["#009246", "#fff", "#CE2B37"],
    DE: ["#000", "#DD0000", "#FFCE00"],
    ES: ["#AA151B", "#F1BF00", "#AA151B"],
    JP: ["#fff"],
    KR: ["#fff"],
    BR: ["#009B3A"],
    CN: ["#DE2910"],
  };
  if (id === "DE" || id === "ES") {
    const rows = stripes[id];
    return (
      <View style={wrap}>
        {rows.map((c, i) => (
          <View key={i} style={{ flex: id === "ES" && i === 1 ? 2 : 1, backgroundColor: c }} />
        ))}
      </View>
    );
  }
  if (id === "FR" || id === "IT") {
    return (
      <View style={[wrap, { flexDirection: "row" }]}>
        {stripes[id].map((c, i) => (
          <View key={i} style={{ flex: 1, backgroundColor: c }} />
        ))}
      </View>
    );
  }
  if (id === "JP") {
    return (
      <View style={[wrap, { backgroundColor: "#fff", alignItems: "center", justifyContent: "center" }]}>
        <View style={{ width: h * 0.52, height: h * 0.52, borderRadius: 99, backgroundColor: "#BC002D" }} />
      </View>
    );
  }
  if (id === "KR") {
    return (
      <View style={[wrap, { backgroundColor: "#fff", alignItems: "center", justifyContent: "center" }]}>
        <View style={{ width: h * 0.55, height: h * 0.55, borderRadius: 99, overflow: "hidden", flexDirection: "row" }}>
          <View style={{ flex: 1, backgroundColor: "#CD2E3A" }} />
          <View style={{ flex: 1, backgroundColor: "#0047A0" }} />
        </View>
      </View>
    );
  }
  if (id === "BR") {
    return (
      <View style={[wrap, { backgroundColor: "#009B3A", alignItems: "center", justifyContent: "center" }]}>
        <View style={styles.diamond} />
      </View>
    );
  }
  if (id === "CN") {
    return (
      <View style={[wrap, { backgroundColor: "#DE2910", padding: 3 }]}>
        <Text style={{ color: "#FFDE00", fontSize: size * 0.55, lineHeight: size * 0.6 }}>★</Text>
      </View>
    );
  }
  return <View style={[wrap, { backgroundColor: "#ddd" }]} />;
}

function ChartBox({ children, minHeight = 210 }: { children: (w: number) => ReactNode; minHeight?: number }) {
  const [w, setW] = useState(0);
  return (
    <View style={{ width: "100%", minHeight }} onLayout={(e) => setW(e.nativeEvent.layout.width)}>
      {w > 0 ? children(w) : null}
    </View>
  );
}

export function GroggyGraph() {
  return (
    <View style={styles.card}>
      <Text style={styles.cardTitle}>Morning Energy Levels</Text>
      <ChartBox minHeight={210}>
        {(w) => (
          <Svg width={w} height={210} viewBox="0 0 320 210">
            <Defs>
              <SvgGrad id="groggyFill" x1="0" y1="0" x2="0" y2="1">
                <Stop offset="0" stopColor="#FECACA" stopOpacity="0.75" />
                <Stop offset="1" stopColor="#FFF1F2" stopOpacity="0.05" />
              </SvgGrad>
            </Defs>
            <Path d="M20 118 C 70 118, 110 112, 150 108 L 188 122 L 228 96 L 262 118 L 304 132 L 304 178 L 20 178 Z" fill="url(#groggyFill)" />
            <Path
              d="M20 118 L 48 78 L 72 108 L 98 62 L 128 118 L 158 86 L 188 122 L 228 96 L 262 118 L 304 132"
              fill="none"
              stroke="#EF4444"
              strokeWidth="2.4"
              strokeLinejoin="round"
              strokeLinecap="round"
            />
            <Circle cx="304" cy="132" r="6" fill="#fff" stroke="#EF4444" strokeWidth="2.2" />
            <Path
              d="M20 118 C 78 118, 120 108, 168 62 C 208 24, 250 18, 304 28"
              fill="none"
              stroke="#111"
              strokeWidth="3.8"
              strokeLinecap="round"
            />
            <Circle cx="304" cy="28" r="6.5" fill="#111" />
            <SvgText x="52" y="168" fill="#F9A8A8" fontSize="9" fontWeight="700">
              SNOOZE CYCLE
            </SvgText>
            <SvgText x="214" y="168" fill="#F87171" fontSize="9" fontWeight="700">
              GROGGY ZONE
            </SvgText>
          </Svg>
        )}
      </ChartBox>
      <View style={styles.badgeWrap} pointerEvents="none">
        <View style={styles.badge}>
          <Text style={styles.badgeTxt}>⚡  Wayk Protocol</Text>
        </View>
      </View>
      <Text style={styles.cardFoot}>Avoid the 'groggy zone'. Wayk launches you straight into alertness.</Text>
    </View>
  );
}

function GlowNode({
  x,
  y,
  color,
  kind,
}: {
  x: number;
  y: number;
  color: string;
  kind: "bell" | "zz" | "warn" | "check" | "sun";
}) {
  return (
    <G>
      <Circle cx={x} cy={y} r="18" fill={color} opacity="0.16" />
      <Circle cx={x} cy={y} r="12" fill={color} opacity="0.28" />
      <Circle cx={x} cy={y} r="9" fill="#fff" stroke={color} strokeWidth="1.7" />
      {kind === "bell" ? (
        <Path
          d={`M${x - 4} ${y - 2} a4 4 0 0 1 8 0 v4 h-8 z M${x - 5} ${y + 2} h10 M${x} ${y + 4} a2 2 0 0 0 0 0`}
          fill="none"
          stroke={color}
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      ) : null}
      {kind === "zz" ? (
        <SvgText x={x} y={y + 3.5} textAnchor="middle" fontSize="8" fontWeight="800" fill={color}>
          Zz
        </SvgText>
      ) : null}
      {kind === "warn" ? (
        <Path d={`M${x} ${y - 5} L${x + 5} ${y + 4} L${x - 5} ${y + 4} Z`} fill={color} />
      ) : null}
      {kind === "check" ? (
        <Path d={`M${x - 3.5} ${y} l2.4 2.6 5 -5`} fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
      ) : null}
      {kind === "sun" ? (
        <G>
          <Circle cx={x} cy={y} r="3.2" fill={color} />
          <Path
            d={`M${x} ${y - 6} v1.6 M${x} ${y + 4.4} v1.6 M${x - 6} ${y} h1.6 M${x + 4.4} ${y} h1.6`}
            stroke={color}
            strokeWidth="1.3"
            strokeLinecap="round"
          />
        </G>
      ) : null}
    </G>
  );
}

export function MorningCompare() {
  return (
    <View style={styles.compare}>
      <ChartBox minHeight={250}>
        {(w) => {
          const h = 250;
          const mid = w / 2;
          const lx = Math.max(28, mid * 0.28);
          const rx = mid + Math.max(28, mid * 0.28);
          const typical = [
            { y: 40, t: "7:00", l: "Alarm", c: "#F5C518", k: "bell" as const },
            { y: 96, t: "7:09", l: "Snooze", c: "#F59E0B", k: "zz" as const },
            { y: 152, t: "7:18", l: "Snooze", c: "#F97316", k: "zz" as const },
            { y: 208, t: "7:27", l: "Panic", c: "#EF4444", k: "warn" as const },
          ];
          const wayk = [
            { y: 40, t: "7:00", l: "Alarm", k: "bell" as const },
            { y: 96, t: "7:01", l: "Mission", k: "check" as const },
            { y: 152, t: "7:02", l: "Started", k: "sun" as const },
          ];
          const xs = [lx, lx + 26, lx - 20, lx + 24];
          const zig = `M ${xs[0]} ${typical[0].y} L ${xs[1]} ${typical[1].y} L ${xs[2]} ${typical[2].y} L ${xs[3]} ${typical[3].y}`;
          return (
            <Svg width={w} height={h} viewBox={`0 0 ${w} ${h}`}>
              <Defs>
                <SvgGrad id="chaos" x1="0" y1="0" x2="0" y2="1">
                  <Stop offset="0" stopColor="#F5C518" />
                  <Stop offset="0.5" stopColor="#F97316" />
                  <Stop offset="1" stopColor="#EF4444" />
                </SvgGrad>
              </Defs>
              <SvgText x={12} y={16} fill="#A1A1AA" fontSize="10" fontWeight="700">
                TYPICAL MORNING
              </SvgText>
              <SvgText x={mid + 6} y={16} fill="#34C759" fontSize="10" fontWeight="700">
                WAYK MORNING
              </SvgText>
              <Path d={zig} fill="none" stroke="url(#chaos)" strokeWidth="3.4" strokeLinejoin="round" strokeLinecap="round" />
              <Line x1={rx} y1={40} x2={rx} y2={168} stroke="#34C759" strokeWidth="3.4" strokeLinecap="round" />
              {typical.map((p, i) => (
                <G key={p.t + p.l}>
                  <GlowNode x={xs[i]} y={p.y} color={p.c} kind={p.k} />
                  <SvgText x={xs[i] + 22} y={p.y - 1} fill="#111" fontSize="12" fontWeight="800">
                    {p.t}
                  </SvgText>
                  <SvgText x={xs[i] + 22} y={p.y + 14} fill="#8E8E93" fontSize="11">
                    {p.l}
                  </SvgText>
                </G>
              ))}
              {wayk.map((p) => (
                <G key={p.t}>
                  <GlowNode x={rx} y={p.y} color="#34C759" kind={p.k} />
                  <SvgText x={rx + 22} y={p.y - 1} fill="#111" fontSize="12" fontWeight="800">
                    {p.t}
                  </SvgText>
                  <SvgText x={rx + 22} y={p.y + 14} fill="#8E8E93" fontSize="11">
                    {p.l}
                  </SvgText>
                </G>
              ))}
            </Svg>
          );
        }}
      </ChartBox>
      <View style={styles.gained}>
        <Text style={styles.gainedBig}>25 MINS</Text>
        <Text style={styles.gainedSub}>GAINED</Text>
      </View>
    </View>
  );
}

export function PushupSun() {
  return (
    <View style={{ alignItems: "center", marginVertical: 8 }}>
      <Svg width={260} height={186} viewBox="0 0 260 186">
        <Ellipse cx="130" cy="164" rx="92" ry="7" fill="#E8E8ED" />
        <Rect x="38" y="146" width="184" height="20" rx="6" fill="#3B82F6" />
        <Rect x="46" y="150" width="168" height="8" rx="3" fill="#60A5FA" />
        <Path d="M108 108 L96 150" stroke="#111" strokeWidth="3.2" strokeLinecap="round" />
        <Path d="M152 108 L164 150" stroke="#111" strokeWidth="3.2" strokeLinecap="round" />
        <Path d="M96 150 L84 150" stroke="#111" strokeWidth="3.2" strokeLinecap="round" />
        <Path d="M164 150 L176 150" stroke="#111" strokeWidth="3.2" strokeLinecap="round" />
        <Path d="M98 88 L58 148" stroke="#111" strokeWidth="3.2" strokeLinecap="round" />
        <Path d="M162 88 L202 148" stroke="#111" strokeWidth="3.2" strokeLinecap="round" />
        <Path d="M58 148 L48 148" stroke="#111" strokeWidth="3.2" strokeLinecap="round" />
        <Path d="M202 148 L212 148" stroke="#111" strokeWidth="3.2" strokeLinecap="round" />
        {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
          const a = (deg * Math.PI) / 180;
          const x1 = 130 + Math.cos(a) * 34;
          const y1 = 72 + Math.sin(a) * 34;
          const x2 = 130 + Math.cos(a) * 46;
          const y2 = 72 + Math.sin(a) * 46;
          return (
            <Path
              key={deg}
              d={`M${x1} ${y1} L${x2} ${y2}`}
              stroke="#F5A524"
              strokeWidth="5"
              strokeLinecap="round"
            />
          );
        })}
        <Circle cx="130" cy="72" r="28" fill="#F5A524" />
        <Circle cx="130" cy="72" r="20" fill="#FFD34D" />
        <Circle cx="121" cy="68" r="2.8" fill="#111" />
        <Circle cx="139" cy="68" r="2.8" fill="#111" />
        <Circle cx="120" cy="66.6" r="0.9" fill="#fff" />
        <Circle cx="138" cy="66.6" r="0.9" fill="#fff" />
        <Path d="M121 80c3.6 5.2 14.4 5.2 18 0" fill="none" stroke="#111" strokeWidth="2.2" strokeLinecap="round" />
        <Circle cx="156" cy="50" r="6" fill="#7DD3FC" />
        <Path d="M156 40 v8" stroke="#7DD3FC" strokeWidth="2.2" strokeLinecap="round" />
        <Path d="M149 46 l7 6" stroke="#7DD3FC" strokeWidth="2" strokeLinecap="round" />
      </Svg>
    </View>
  );
}

export function DnaMark() {
  return (
    <View style={styles.dna}>
      <Svg width={92} height={92} viewBox="0 0 92 92">
        <Path
          d="M30 10 C 58 22, 58 38, 30 50 C 8 62, 8 74, 34 82"
          fill="none"
          stroke="#A855F7"
          strokeWidth="4.5"
          strokeLinecap="round"
        />
        <Path
          d="M62 10 C 34 22, 34 38, 62 50 C 84 62, 84 74, 58 82"
          fill="none"
          stroke="#22D3EE"
          strokeWidth="4.5"
          strokeLinecap="round"
        />
        {[18, 30, 42, 54, 66].map((y, i) => {
          const inset = i % 2 === 0 ? 0 : 8;
          return (
            <Line
              key={y}
              x1={32 + inset}
              y1={y}
              x2={60 - inset}
              y2={y}
              stroke={i % 2 ? "#A855F7" : "#22D3EE"}
              strokeWidth="2.6"
              strokeLinecap="round"
              opacity="0.85"
            />
          );
        })}
      </Svg>
    </View>
  );
}

export function SpeedGauge({ value }: { value: number }) {
  const tip = useMemo(() => {
    const t = Math.min(1, Math.max(0, (value - 1) / 4));
    const ang = Math.PI - t * Math.PI;
    const cx = 160;
    const cy = 152;
    const r = 100;
    return { x: cx + r * Math.cos(ang), y: cy - r * Math.sin(ang), cx, cy };
  }, [value]);

  return (
    <View style={styles.card}>
      <ChartBox minHeight={188}>
        {(w) => (
          <Svg width={w} height={188} viewBox="0 0 320 188">
            <Defs>
              <SvgGrad id="gauge" x1="0" y1="0" x2="1" y2="0">
                <Stop offset="0" stopColor="#FF3B30" />
                <Stop offset="0.5" stopColor="#FFCC00" />
                <Stop offset="1" stopColor="#34C759" />
              </SvgGrad>
            </Defs>
            <Path d="M32 152 A128 128 0 0 1 288 152" fill="none" stroke="#F3F3F3" strokeWidth="22" strokeLinecap="round" />
            <Path d="M32 152 A128 128 0 0 1 288 152" fill="none" stroke="url(#gauge)" strokeWidth="22" strokeLinecap="round" />
            <Line x1={tip.cx} y1={tip.cy} x2={tip.x} y2={tip.y} stroke="#111" strokeWidth="3.2" strokeLinecap="round" />
            <Circle cx={tip.cx} cy={tip.cy} r="6.5" fill="#111" />
            <Circle cx={tip.x} cy={tip.y} r="8" fill={value < 2.2 ? "#FF3B30" : value < 3.8 ? "#FFCC00" : "#34C759"} />
          </Svg>
        )}
      </ChartBox>
      <View style={styles.gaugeCenter} pointerEvents="none">
        <Text style={styles.gaugeVal}>{value.toFixed(1)}x</Text>
        <Text style={styles.gaugeCap}>FASTER</Text>
      </View>
      <View style={styles.gaugeLabels}>
        <View>
          <Text style={{ color: "#FF3B30", fontWeight: "800" }}>Slow</Text>
          <Text style={styles.lbl}>Groggy</Text>
        </View>
        <View style={{ alignItems: "flex-end" }}>
          <Text style={{ color: colors.green, fontWeight: "800" }}>Instant</Text>
          <Text style={styles.lbl}>Active</Text>
        </View>
      </View>
      <Text style={styles.cardFoot}>Wayk eliminates snoozing for instant wake ups.</Text>
    </View>
  );
}

export function BellGlow() {
  return (
    <View style={{ alignItems: "center", marginTop: 28 }}>
      <View style={styles.glowOuter}>
        <View style={styles.glowMid}>
          <View style={styles.glowInner}>
            <Text style={{ fontSize: 36 }}>🔔</Text>
          </View>
        </View>
      </View>
    </View>
  );
}

export function WakeReceipt() {
  return (
    <View style={styles.receiptWrap}>
      <ChartBox minHeight={148}>
        {(w) => (
          <Svg width={w} height={148} viewBox="0 0 320 148" preserveAspectRatio="xMidYMid slice">
            <Defs>
              <SvgGrad id="sky" x1="0" y1="0" x2="0" y2="1">
                <Stop offset="0" stopColor="#6B90C4" />
                <Stop offset="0.55" stopColor="#E8B07A" />
                <Stop offset="1" stopColor="#F3D7A0" />
              </SvgGrad>
            </Defs>
            <Path d="M0 0 h320 v148 h-320 z" fill="url(#sky)" />
            <Path d="M0 108 C 80 96, 160 118, 320 100 v48 h-320 z" fill="#5B8DEF" opacity="0.55" />
            <Path d="M40 108 L 40 86 h88 v22" fill="none" stroke="#C4A574" strokeWidth="6" />
            <Path d="M40 86 h88" stroke="#A67C52" strokeWidth="5" />
            <Circle cx="168" cy="58" r="22" fill="#FFD34D" />
            <Circle cx="162" cy="54" r="2.2" fill="#111" />
            <Circle cx="174" cy="54" r="2.2" fill="#111" />
            <Path d="M162 64c3 4 11 4 14 0" fill="none" stroke="#111" strokeWidth="1.8" strokeLinecap="round" />
            <Path d="M188 70 L 248 42" stroke="#4B3F2F" strokeWidth="2" />
            <Path d="M248 42 L 248 78" stroke="#4B3F2F" strokeWidth="1.5" />
            <SvgText x="14" y="24" fill="#fff" fontSize="13" fontWeight="800">
              AUG 11
            </SvgText>
            <Circle cx="296" cy="20" r="11" fill="rgba(255,255,255,0.28)" />
            <Path d="M292 24 l8 -8 M300 16 v6 M300 16 h-6" fill="none" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" />
          </Svg>
        )}
      </ChartBox>
    </View>
  );
}

export function PlanHeroCard({ time, mission }: { time: string; mission: string }) {
  return (
    <View style={styles.planHero}>
      <View style={StyleSheet.absoluteFill} pointerEvents="none">
        <ChartBox minHeight={120}>
          {(w) => (
            <Svg width={w} height={120} viewBox="0 0 320 120">
              <Defs>
                <SvgGrad id="heroSky" x1="0" y1="0" x2="0" y2="1">
                  <Stop offset="0" stopColor="#6B90C4" />
                  <Stop offset="1" stopColor="#F3D7A0" />
                </SvgGrad>
              </Defs>
              <Path d="M0 0 h320 v120 h-320 z" fill="url(#heroSky)" />
              <Circle cx="250" cy="42" r="20" fill="#FFD34D" />
            </Svg>
          )}
        </ChartBox>
      </View>
      <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "flex-end", flex: 1 }}>
        <View>
          <Text style={{ color: "white", fontSize: 28, fontWeight: "800" }}>{time.toLowerCase()}</Text>
          <Text style={{ color: "white", fontSize: 16, marginTop: 2 }}>{mission}</Text>
        </View>
        <View style={styles.noBadge}>
          <Text style={{ fontWeight: "800", fontSize: 12 }}>No. 1</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  flag: {
    borderRadius: 3,
    overflow: "hidden",
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: "rgba(0,0,0,0.12)",
  },
  diamond: {
    width: 14,
    height: 14,
    backgroundColor: "#FEDD00",
    transform: [{ rotate: "45deg" }],
  },
  card: {
    backgroundColor: colors.white,
    borderRadius: 22,
    padding: 16,
    marginTop: 22,
    position: "relative",
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 8 },
    elevation: 3,
    borderWidth: 1,
    borderColor: "#F0F0F0",
  },
  badgeWrap: { position: "absolute", top: 86, left: 108 },
  badge: { backgroundColor: "#111", borderRadius: 99, paddingHorizontal: 12, paddingVertical: 6 },
  badgeTxt: { color: "#fff", fontSize: 11, fontWeight: "700" },
  cardFoot: { textAlign: "center", color: colors.muted, fontSize: 13, lineHeight: 18, marginTop: 8 },
  compare: {
    backgroundColor: colors.white,
    borderRadius: 22,
    padding: 12,
    marginTop: 22,
    borderWidth: 1,
    borderColor: "#F0F0F0",
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 6 },
    elevation: 2,
  },
  lbl: { fontSize: 12, color: colors.muted },
  gained: {
    backgroundColor: colors.greenSoft,
    borderRadius: 14,
    paddingVertical: 10,
    alignItems: "center",
    marginTop: 4,
    marginHorizontal: 8,
    marginBottom: 8,
  },
  gainedBig: { color: colors.greenText, fontWeight: "800", fontSize: 16 },
  gainedSub: { color: colors.greenText, fontSize: 10, letterSpacing: 1, fontWeight: "700" },
  dna: { width: 92, height: 92, borderRadius: 28, alignItems: "center", justifyContent: "center", alignSelf: "center", backgroundColor: "#F4F0FF" },
  gaugeCenter: { position: "absolute", top: 108, left: 0, right: 0, alignItems: "center" },
  gaugeVal: { fontSize: 32, fontWeight: "800" },
  gaugeCap: { fontSize: 11, color: colors.muted, letterSpacing: 1.4, fontWeight: "700" },
  gaugeLabels: { flexDirection: "row", justifyContent: "space-between", marginTop: -4, paddingHorizontal: 8 },
  glowOuter: { width: 168, height: 168, borderRadius: 84, backgroundColor: "#FFF4D6", alignItems: "center", justifyContent: "center" },
  glowMid: { width: 128, height: 128, borderRadius: 64, backgroundColor: "#FFE8A3", alignItems: "center", justifyContent: "center" },
  glowInner: { width: 88, height: 88, borderRadius: 44, backgroundColor: "#FFC107", alignItems: "center", justifyContent: "center" },
  receiptWrap: { borderRadius: 18, overflow: "hidden", height: 148, backgroundColor: "#6B90C4" },
  planHero: {
    borderRadius: 20,
    minHeight: 120,
    overflow: "hidden",
    padding: 18,
    marginTop: 4,
  },
  noBadge: { backgroundColor: "rgba(255,255,255,0.85)", borderRadius: 99, paddingHorizontal: 10, paddingVertical: 5 },
});
