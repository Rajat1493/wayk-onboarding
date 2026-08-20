import { useEffect, useState, type ReactNode } from "react";
import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { formatTime, useOnboarding, type Answers } from "./store";
import { colors, radius, space } from "./theme";
import { OptionCard, PrimaryButton, Screen, Subtitle, Title, tap } from "./ui";
import {
  BellGlow,
  DnaMark,
  FlagIcon,
  GroggyGraph,
  LaurelStars,
  MorningCompare,
  PlanHeroCard,
  PushupSun,
  SpeedGauge,
  SunMascot,
  WakeReceipt,
} from "./visuals";
import { SignaturePad, TimeWheel } from "./pickers";

const LANGUAGES: { flag: string; name: string }[] = [
  { flag: "US", name: "English" },
  { flag: "FR", name: "Français" },
  { flag: "DE", name: "Deutsch" },
  { flag: "ES", name: "Español" },
  { flag: "IT", name: "Italiano" },
  { flag: "JP", name: "日本語" },
  { flag: "KR", name: "한국어" },
  { flag: "BR", name: "Português" },
  { flag: "CN", name: "简体中文" },
];

const LANG_FLAG: Record<string, string> = Object.fromEntries(LANGUAGES.map((l) => [l.name, l.flag]));

function Choice({
  title,
  subtitle,
  field,
  options,
  right,
}: {
  title: string;
  subtitle?: string;
  field: keyof Answers;
  options: { label: string; sub?: string; left?: ReactNode }[];
  right?: ReactNode;
}) {
  const { answers, setAnswer, next, back, progress } = useOnboarding();
  const value = answers[field] as string | null;
  return (
    <Screen
      progress={progress}
      onBack={back}
      right={right}
      footer={<PrimaryButton label="Continue" disabled={!value} onPress={next} />}
    >
      <Title>{title}</Title>
      {subtitle ? <Subtitle>{subtitle}</Subtitle> : null}
      <ScrollView style={{ marginTop: 22, flex: 1 }} showsVerticalScrollIndicator={false}>
        {options.map((o) => (
          <OptionCard
            key={o.label}
            label={o.label}
            sub={o.sub}
            left={o.left}
            selected={value === o.label}
            onPress={() => setAnswer(field, o.label as never)}
          />
        ))}
      </ScrollView>
    </Screen>
  );
}

export function SplashScreen() {
  const { next } = useOnboarding();
  useEffect(() => {
    const t = setTimeout(next, 900);
    return () => clearTimeout(t);
  }, [next]);
  return (
    <View style={styles.center}>
      <Text style={styles.logo}>Wayk</Text>
    </View>
  );
}

export function WelcomeScreen() {
  const { next, showAtt, setShowAtt, setShowLanguage, answers } = useOnboarding();
  const flagId = LANG_FLAG[answers.language] ?? "US";

  const dismissAtt = () => {
    setShowAtt(false);
    setTimeout(() => setShowLanguage(true), 280);
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <Screen
        footer={
          <View>
            <PrimaryButton label="Build my plan  →" onPress={next} />
            <Text style={styles.footMuted}>Join 500k+ people waking up with Wayk</Text>
            <Text style={styles.footLine}>
              Already have an account? <Text style={styles.link}>Sign in</Text>
            </Text>
            <Text style={styles.footLine}>
              Purchased on the web? <Text style={styles.link}>Activate your account</Text>
            </Text>
          </View>
        }
      >
        <Pressable style={styles.flag} onPress={() => setShowLanguage(true)}>
          <FlagIcon id={flagId} size={18} />
        </Pressable>
        <Text style={styles.hero}>Stop hitting snooze.{"\n"}Start winning{"\n"}mornings.</Text>
        <Text style={styles.heroSub}>One alarm. One mission. You're up.</Text>
        <View style={{ flex: 1, justifyContent: "center" }}>
          <LaurelStars />
        </View>
      </Screen>

      <Modal visible={showAtt} transparent animationType="fade" statusBarTranslucent>
        <View style={styles.modalDim}>
          <View style={styles.att}>
            <View style={styles.appIcon}>
              <SunMascot size={52} />
            </View>
            <Text style={styles.attTitle}>
              Allow “Wayk” to track your activity across other companies’ apps and websites?
            </Text>
            <Text style={styles.attBody}>
              This helps Wayk understand which features improve your morning routine. Your personal data is never sold.
            </Text>
            <Pressable style={styles.attBtn} onPress={dismissAtt}>
              <Text style={styles.attBtnText}>Ask App Not to Track</Text>
            </Pressable>
            <Pressable style={styles.attBtn} onPress={dismissAtt}>
              <Text style={styles.attBtnText}>Allow</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </View>
  );
}

export function LanguageSheet() {
  const { showLanguage, setShowLanguage, answers, setAnswer } = useOnboarding();
  const { height } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  return (
    <Modal visible={showLanguage} transparent animationType="slide" statusBarTranslucent>
      <View style={{ flex: 1, justifyContent: "flex-end" }}>
        <Pressable style={styles.sheetDim} onPress={() => setShowLanguage(false)} />
        <View style={[styles.sheet, { height: height * 0.58 }]}>
          <View style={styles.grab} />
          <View style={styles.sheetHead}>
            <Pressable onPress={() => setShowLanguage(false)} style={styles.close}>
              <Text style={{ fontSize: 16, color: "#3A3A3C" }}>✕</Text>
            </Pressable>
            <Text style={styles.sheetTitle}>Language</Text>
            <View style={{ width: 36 }} />
          </View>
          <ScrollView
            style={{ flex: 1 }}
            contentContainerStyle={{ paddingBottom: Math.max(insets.bottom, 16) + 8 }}
            showsVerticalScrollIndicator={false}
            nestedScrollEnabled
            bounces
          >
            {LANGUAGES.map(({ flag, name }) => (
              <Pressable
                key={name}
                style={styles.langRow}
                onPress={() => {
                  tap();
                  setAnswer("language", name);
                  setShowLanguage(false);
                }}
              >
                <FlagIcon id={flag} size={22} />
                <Text style={styles.langName}>{name}</Text>
                {answers.language === name ? (
                  <View style={styles.greenCheck}>
                    <Text style={{ color: "white", fontWeight: "800" }}>✓</Text>
                  </View>
                ) : (
                  <View style={{ width: 24 }} />
                )}
              </Pressable>
            ))}
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}

export function AgeScreen() {
  return (
    <Choice
      title="What's your age range?"
      field="ageRange"
      options={["13-17", "18-24", "25-34", "35-44", "45-54", "55+"].map((label) => ({ label }))}
    />
  );
}

export function MorningPersonScreen() {
  const { setShowLanguage, answers } = useOnboarding();
  return (
    <Choice
      title="Do you feel like a morning person?"
      field="morningPerson"
      options={[{ label: "Yes" }, { label: "Not yet" }]}
      right={
        <Pressable onPress={() => setShowLanguage(true)} style={styles.flag}>
          <FlagIcon id={LANG_FLAG[answers.language] ?? "US"} size={16} />
        </Pressable>
      }
    />
  );
}

export function GenderScreen() {
  return (
    <Choice
      title="What best describes you?"
      field="gender"
      options={[{ label: "Male" }, { label: "Female" }, { label: "Other" }]}
    />
  );
}

export function BedReasonScreen() {
  return (
    <Choice
      title="First thought when the alarm goes off?"
      field="bedReason"
      options={[
        { label: "Phone scrolling" },
        { label: "Snooze loop" },
        { label: "Sleep through alarms" },
        { label: "I wake up but stay in bed" },
      ]}
    />
  );
}

export function GroggyScreen() {
  const { next, back, progress } = useOnboarding();
  return (
    <Screen progress={progress} onBack={back} footer={<PrimaryButton label="Continue" onPress={next} />}>
      <Title>Wayk gets you out of bed</Title>
      <GroggyGraph />
    </Screen>
  );
}

export function AlarmCountScreen() {
  return (
    <Choice
      title="How many alarms do you set?"
      field="alarmCount"
      options={[{ label: "One" }, { label: "2-3" }, { label: "4+" }]}
    />
  );
}

export function WouldWakeScreen() {
  return (
    <Choice
      title="If you set one alarm, would you wake up?"
      field="wouldWake"
      options={[{ label: "Yes" }, { label: "Sometimes" }, { label: "No" }]}
    />
  );
}

export function BackToSleepScreen() {
  return (
    <Choice
      title="Do you ever turn off the alarm and go back to sleep?"
      field="backToSleep"
      options={[
        { label: "Often" },
        { label: "Sometimes" },
        { label: "Rarely" },
        { label: "Never" },
      ]}
    />
  );
}

export function CompareScreen() {
  const { next, back, progress } = useOnboarding();
  return (
    <Screen progress={progress} onBack={back} footer={<PrimaryButton label="Continue" onPress={next} />}>
      <Title>One alarm. One mission.</Title>
      <MorningCompare />
    </Screen>
  );
}

export function NightFeelingScreen() {
  return (
    <Choice
      title="How do you feel setting your alarm at night?"
      field="nightFeeling"
      options={[
        { label: "Motivated" },
        { label: "Anxious about sleep" },
        { label: "Defeated" },
        { label: "Neutral" },
      ]}
    />
  );
}

export function WakeFeelingScreen() {
  return (
    <Choice
      title="How do you feel right after waking up?"
      field="wakeFeeling"
      options={[
        { label: "Ready to go" },
        { label: "Groggy" },
        { label: "Anxious or stressed" },
        { label: "Neutral" },
      ]}
    />
  );
}

export function AwakeTimeScreen() {
  return (
    <Choice
      title="How long until you feel fully awake?"
      field="awakeTime"
      options={[
        { label: "Instantly" },
        { label: "10-15 minutes" },
        { label: "30 minutes or more" },
      ]}
    />
  );
}

export function BiologyScreen() {
  const { next, back, progress } = useOnboarding();
  return (
    <Screen progress={progress} onBack={back} footer={<PrimaryButton label="Continue" onPress={next} />}>
      <View style={{ flex: 1, alignItems: "center", justifyContent: "center", paddingHorizontal: 8 }}>
        <DnaMark />
        <Text style={[styles.centerTitle, { marginTop: 28 }]}>Biology, Not Laziness</Text>
        <Text style={styles.centerBody}>
          When the alarm rings, your prefrontal cortex is still asleep. This is 'Sleep Inertia.' You can't think your
          way out of bed when your brain is offline.
        </Text>
      </View>
    </Screen>
  );
}

export function UsualTimeScreen() {
  const { answers, setAnswer, next, back, progress } = useOnboarding();
  return (
    <Screen progress={progress} onBack={back} footer={<PrimaryButton label="Continue" onPress={next} />}>
      <Title>What time do you usually get out of bed?</Title>
      <Subtitle>This helps us set a realistic first target.</Subtitle>
      <TimeWheel value={answers.usualTime} onChange={(t) => setAnswer("usualTime", t)} />
    </Screen>
  );
}

export function TargetTimeScreen() {
  const { answers, setAnswer, next, back, progress } = useOnboarding();
  return (
    <Screen progress={progress} onBack={back} footer={<PrimaryButton label="Continue" onPress={next} />}>
      <Title>What time do you want to be up?</Title>
      <Subtitle>Your ideal daily wake up time.</Subtitle>
      <TimeWheel value={answers.targetTime} onChange={(t) => setAnswer("targetTime", t)} />
    </Screen>
  );
}

export function TargetSummaryScreen() {
  const { answers, next, back, progress } = useOnboarding();
  return (
    <Screen progress={progress} onBack={back} footer={<PrimaryButton label="Continue" onPress={next} />}>
      <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
        <Text style={styles.centerTitle}>Waking up at {formatTime(answers.targetTime)} is your target.</Text>
        <Text style={styles.gain}>+15 minutes every morning</Text>
        <Text style={styles.gainSub}>+7 hours this month</Text>
      </View>
    </Screen>
  );
}

export function QuoteScreen() {
  const { next, back, progress } = useOnboarding();
  return (
    <Screen progress={progress} onBack={back} footer={<PrimaryButton label="Continue" onPress={next} />}>
      <View style={{ flex: 1, alignItems: "center", justifyContent: "center", paddingHorizontal: 12 }}>
        <Text style={{ fontSize: 56, color: "#E5E5EA", marginBottom: 8 }}>“</Text>
        <Text style={styles.quote}>If you win the morning, you win the day.</Text>
        <Text style={styles.author}>Tim Ferriss</Text>
      </View>
    </Screen>
  );
}

const MISSIONS = [
  { label: "Object Hunt", sub: "Photograph a random object", bg: "#EDE9FE", icon: "📷" },
  { label: "Push Ups", sub: "15 seconds of push-ups", bg: "#FDE8E4", icon: "💪" },
  { label: "Squats", sub: "15 seconds of squats", bg: "#FDECC8", icon: "🏋️" },
  { label: "Math Problem", sub: "Solve math problems", bg: "#EDE7F6", icon: "√x" },
  { label: "Sky Photo", sub: "Photograph the morning sky", bg: "#E0F2FE", icon: "🌤️" },
  { label: "Make Your Bed", sub: "Show a made bed", bg: "#EDE4F5", icon: "🛏️" },
];

export function MissionScreen() {
  const { answers, setAnswer, next, back, progress } = useOnboarding();
  return (
    <Screen
      progress={progress}
      onBack={back}
      footer={<PrimaryButton label="Continue" disabled={!answers.mission} onPress={next} />}
    >
      <Title>Choose your wake up mission</Title>
      <Subtitle>You'll do this to turn off your alarm.</Subtitle>
      <ScrollView style={{ marginTop: 18 }} showsVerticalScrollIndicator={false}>
        {MISSIONS.map((m) => (
          <OptionCard
            key={m.label}
            label={m.label}
            sub={m.sub}
            selected={answers.mission === m.label}
            onPress={() => setAnswer("mission", m.label)}
            left={
              <View style={[styles.missionIcon, { backgroundColor: m.bg }]}>
                <Text style={{ fontSize: 16 }}>{m.icon}</Text>
              </View>
            }
          />
        ))}
      </ScrollView>
    </Screen>
  );
}

export function MissionSetupScreen() {
  const { answers, setAnswer, next, back, progress } = useOnboarding();
  const unit = answers.pushupMode === "time" ? "seconds" : "reps";
  const noun = answers.mission === "Squats" ? "squats" : "push-ups";
  return (
    <Screen progress={progress} onBack={back} footer={<PrimaryButton label="Continue" onPress={next} />}>
      <Title>Set up your {noun}.</Title>
      <Subtitle>You can change this anytime in settings.</Subtitle>
      <View style={styles.seg}>
        {(["time", "reps"] as const).map((m) => (
          <Pressable
            key={m}
            onPress={() => setAnswer("pushupMode", m)}
            style={[styles.segBtn, answers.pushupMode === m && styles.segOn]}
          >
            <Text style={[styles.segText, answers.pushupMode === m && { color: colors.text }]}>
              {m === "time" ? "Time" : "Reps"}
            </Text>
          </Pressable>
        ))}
      </View>
      <View style={styles.stepperCard}>
        <View style={styles.stepper}>
          <Pressable
            style={styles.roundBtn}
            onPress={() => setAnswer("pushupValue", Math.max(5, answers.pushupValue - 5))}
          >
            <Text style={styles.roundTxt}>−</Text>
          </Pressable>
          <View style={{ alignItems: "center" }}>
            <Text style={styles.stepVal}>{answers.pushupValue}</Text>
            <Text style={{ color: colors.muted }}>{unit}</Text>
          </View>
          <Pressable
            style={styles.roundBtn}
            onPress={() => setAnswer("pushupValue", Math.min(60, answers.pushupValue + 5))}
          >
            <Text style={styles.roundTxt}>+</Text>
          </Pressable>
        </View>
        <Text style={styles.stepHint}>
          Do {noun} for {answers.pushupValue} {unit} to turn off your alarm.
        </Text>
      </View>
    </Screen>
  );
}

export function MissionWhyScreen() {
  const { answers, next, back, progress } = useOnboarding();
  const noun = answers.mission === "Squats" ? "squats" : "push ups";
  return (
    <Screen progress={progress} onBack={back} footer={<PrimaryButton label="Continue" onPress={next} />}>
      <Title>Why doing {noun} wakes you up</Title>
      <View style={{ flex: 1, justifyContent: "center" }}>
        <PushupSun />
        <Text style={[styles.centerTitle, { fontSize: 22 }]}>Gets your blood pumping right away</Text>
        <Text style={styles.centerBody}>
          Short bursts of effort spike cortisol and adrenaline, raising heart rate and body temperature so you feel
          awake fast.
        </Text>
      </View>
    </Screen>
  );
}

export function AlarmTimeScreen() {
  const { answers, setAnswer, next, back, progress } = useOnboarding();
  return (
    <Screen
      progress={progress}
      onBack={back}
      footer={
        <PrimaryButton label={`Set alarm for ${formatTime(answers.alarmTime)}`} onPress={next} />
      }
    >
      <Title>Set your first Wayk time</Title>
      <Subtitle>We'll wake you at {formatTime(answers.alarmTime)} with your mission.</Subtitle>
      <TimeWheel value={answers.alarmTime} onChange={(t) => setAnswer("alarmTime", t)} />
    </Screen>
  );
}

const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

export function DaysScreen() {
  const { answers, setAnswer, next, back, progress } = useOnboarding();
  const toggle = (d: string) => {
    const short = d.slice(0, 3);
    const has = answers.days.includes(short);
    setAnswer("days", has ? answers.days.filter((x) => x !== short) : [...answers.days, short]);
  };
  return (
    <Screen
      progress={progress}
      onBack={back}
      footer={<PrimaryButton label="Continue" disabled={answers.days.length === 0} onPress={next} />}
    >
      <Title>Which days should Wayk ring?</Title>
      <Subtitle>Pick the days you want to lock in.</Subtitle>
      <ScrollView style={{ marginTop: 16 }} showsVerticalScrollIndicator={false}>
        {DAYS.map((d) => (
          <OptionCard
            key={d}
            label={d}
            selected={answers.days.includes(d.slice(0, 3))}
            onPress={() => toggle(d)}
          />
        ))}
      </ScrollView>
    </Screen>
  );
}

const SOUNDS: { name: string; color: string; group?: string; emoji?: string }[] = [
  { name: "Default", color: "#C7C7CC", group: "CLASSIC", emoji: "🔔" },
  { name: "Alarm Clock", color: "#8E9AAF" },
  { name: "Reveille", color: "#A3A380" },
  { name: "Sparkles", color: "#C4B5FD" },
  { name: "Mindful Earth", color: "#34C759", group: "VIRAL", emoji: "🔥" },
  { name: "Epic Brass", color: "#EAB308" },
  { name: "Neon", color: "#8B5CF6" },
  { name: "Dialed", color: "#EF4444" },
];

export function SoundScreen() {
  const { answers, setAnswer, next, back, progress } = useOnboarding();
  const [playing, setPlaying] = useState<string | null>(null);
  return (
    <Screen
      progress={progress}
      onBack={back}
      footer={<PrimaryButton label="Continue" disabled={!answers.sound} onPress={next} />}
    >
      <Title>Pick your alarm sound</Title>
      <ScrollView style={{ marginTop: 18 }} showsVerticalScrollIndicator={false}>
        {SOUNDS.map((s) => (
          <View key={s.name}>
            {s.group ? (
              <Text style={styles.group}>
                {s.emoji}  {s.group}
              </Text>
            ) : null}
            <Pressable
              onPress={() => {
                tap();
                setAnswer("sound", s.name);
              }}
              style={[styles.soundRow, answers.sound === s.name && styles.soundOn]}
            >
              <View style={[styles.swatch, { backgroundColor: s.color }]} />
              <Text style={styles.soundName}>{s.name}</Text>
              <Pressable
                onPress={() => setPlaying(playing === s.name ? null : s.name)}
                hitSlop={10}
                style={styles.playBtn}
              >
                <Text style={{ color: colors.muted, fontSize: 13 }}>{playing === s.name ? "■" : "▶"}</Text>
              </Pressable>
              <View style={[styles.radioMini, answers.sound === s.name && styles.radioMiniOn]}>
                {answers.sound === s.name ? <Text style={{ color: "white", fontSize: 11, fontWeight: "800" }}>✓</Text> : null}
              </View>
            </Pressable>
          </View>
        ))}
      </ScrollView>
    </Screen>
  );
}

export function AlarmDuringScreen() {
  return (
    <Choice
      title="Play your alarm during the mission?"
      subtitle="You can change this later in settings."
      field="alarmDuring"
      options={[
        { label: "Keep alarm ringing while completing the mission." },
        { label: "Silence the alarm during my mission. It rings again if I leave the app." },
      ]}
    />
  );
}

export function SourceScreen() {
  return (
    <Choice
      title="Where did you hear about us?"
      field="source"
      options={[
        { label: "Doctor", left: <Text>🩺</Text> },
        { label: "Instagram", left: <Text>📸</Text> },
        { label: "Facebook", left: <Text>📘</Text> },
        { label: "Twitter", left: <Text>𝕏</Text> },
        { label: "YouTube", left: <Text>▶️</Text> },
        { label: "Reddit", left: <Text>🤖</Text> },
        { label: "TikTok", left: <Text>🎵</Text> },
        { label: "A friend", left: <Text>👋</Text> },
      ]}
    />
  );
}

export function GaugeScreen() {
  const { next, back, progress } = useOnboarding();
  const [v, setV] = useState(1);
  useEffect(() => {
    const t = setInterval(() => setV((x) => (x >= 5 ? 5 : +(x + 0.2).toFixed(1))), 60);
    return () => clearInterval(t);
  }, []);
  return (
    <Screen progress={progress} onBack={back} footer={<PrimaryButton label="Continue" onPress={next} />}>
      <Title>Get out of bed 5x faster{"\n"}with Wayk</Title>
      <SpeedGauge value={v} />
    </Screen>
  );
}

export function NotificationsScreen() {
  const { next, back, progress } = useOnboarding();
  return (
    <Screen
      progress={progress}
      onBack={back}
      footer={
        <View>
          <PrimaryButton label="Enable" onPress={next} />
          <Pressable onPress={next} style={{ paddingVertical: 14 }}>
            <Text style={styles.skip}>Not now</Text>
          </Pressable>
        </View>
      }
    >
      <BellGlow />
      <Text style={[styles.centerTitle, { marginTop: 28 }]}>Never miss your alarm</Text>
      <Text style={styles.centerBody}>
        Alarm alerts and reminders that keep your plan on track. Turn them off anytime.
      </Text>
    </Screen>
  );
}

export function CommitmentScreen() {
  const { answers, setAnswer, next, back, progress } = useOnboarding();
  const [locked, setLocked] = useState(false);
  return (
    <Screen
      progress={progress}
      onBack={back}
      footer={
        <PrimaryButton
          label={locked ? "Continue" : "✓  I Commit"}
          disabled={!answers.signed}
          onPress={() => {
            if (!locked) setLocked(true);
            else next();
          }}
        />
      }
    >
      <Text style={styles.centerTitle}>Lock in your commitment</Text>
      <Text style={styles.centerBody}>
        Sign below to put the phone down and get up at {formatTime(answers.alarmTime)}.
      </Text>
      <SignaturePad locked={locked} onSigned={(s) => setAnswer("signed", s)} />
    </Screen>
  );
}

const BUILD_ITEMS = [
  { title: "Configuring your goals", sub: "Morning routine ready" },
  { title: "Setting your mission", subKey: "mission" },
  { title: "Setting alarm tone", sub: "Sound locked in" },
  { title: "Scheduling your alarm", subKey: "alarm" },
  { title: "Setting up wake receipt", sub: "Sunrise ready" },
];

export function BuildingScreen() {
  const { answers, next } = useOnboarding();
  const [pct, setPct] = useState(8);
  const done = Math.min(5, Math.floor(pct / 20));

  useEffect(() => {
    if (pct < 100) return;
    const t = setTimeout(next, 750);
    return () => clearTimeout(t);
  }, [pct, next]);

  useEffect(() => {
    const t = setInterval(() => {
      setPct((p) => (p >= 100 ? 100 : p + 2));
    }, 70);
    return () => clearInterval(t);
  }, []);

  return (
    <Screen padded>
      <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
        <Text style={styles.pct}>{pct}%</Text>
      <Text style={styles.buildTitle}>{pct >= 100 ? "You're all set" : "Setting everything up for you"}</Text>
      <View style={styles.buildTrack}>
        <LinearGradient
          colors={pct >= 100 ? ["#34C759", "#34C759"] : [colors.orange, colors.gold]}
          start={{ x: 0, y: 0.5 }}
          end={{ x: 1, y: 0.5 }}
          style={{ width: `${pct}%`, height: "100%", borderRadius: 99 }}
        />
      </View>
      <Text style={styles.buildStatus}>
        {pct >= 100 ? "All done!" : BUILD_ITEMS[Math.min(4, done)].title + "..."}
      </Text>
      <View style={styles.checkCard}>
        {BUILD_ITEMS.map((item, i) => {
          const on = i < done || pct >= 100;
          const sub =
            item.sub ??
            (item.subKey === "mission" ? `${answers.mission ?? "Mission"} selected` : `Set for ${formatTime(answers.alarmTime)}`);
          return (
            <View key={item.title} style={styles.checkRow}>
              <View style={{ flex: 1 }}>
                <Text style={[styles.checkTitle, !on && { color: colors.muted }]}>{item.title}</Text>
                {on ? <Text style={styles.checkSub}>{sub}</Text> : null}
              </View>
              <View style={[styles.checkDot, on && styles.checkDotOn]}>
                {on ? <Text style={{ color: "white", fontWeight: "800" }}>✓</Text> : null}
              </View>
            </View>
          );
        })}
      </View>
      </View>
    </Screen>
  );
}

export function PlanScreen() {
  const { answers, next } = useOnboarding();
  const [remain, setRemain] = useState(6 * 3600 + 52 * 60 + 52);
  useEffect(() => {
    const t = setInterval(() => setRemain((s) => Math.max(0, s - 1)), 1000);
    return () => clearInterval(t);
  }, []);
  const h = Math.floor(remain / 3600);
  const m = Math.floor((remain % 3600) / 60);
  const s = remain % 60;
  const clock = `${h}h ${m}m ${String(s).padStart(2, "0")}s`;
  const days = ["S", "M", "T", "W", "T", "F", "S"];
  const onDays = new Set(
    answers.days.map((d) => ({ Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6, Sun: 0 }[d] ?? -1))
  );

  return (
    <Screen footer={<PrimaryButton label="Start my plan" onPress={next} />} padded={false}>
      <ScrollView contentContainerStyle={{ paddingHorizontal: space.screen, paddingBottom: 16 }} showsVerticalScrollIndicator={false}>
        <View style={{ alignItems: "center", marginTop: 8 }}>
          <LaurelStars />
          <Text style={[styles.centerTitle, { marginTop: 16 }]}>Your Morning Plan</Text>
          <Text style={styles.centerBody}>Here's what today looks like at {formatTime(answers.alarmTime)}</Text>
          <View style={styles.chips}>
            {[
              ["⏱", `Starts in ${clock}`],
              ["⚡", `Tue ${formatTime(answers.alarmTime)}`],
              ["💪", answers.mission ?? "Mission"],
              ["🔔", answers.sound ?? "Default"],
            ].map(([icon, c]) => (
              <View key={c} style={styles.chip}>
                <Text style={styles.chipText}>{icon}  {c}</Text>
              </View>
            ))}
          </View>
        </View>
        <Text style={styles.section}>HERE'S TODAY</Text>
        <View style={styles.planCard}>
          {[
            [`${formatTime(answers.alarmTime)} — Alarm rings`, "bell"],
            [`Complete ${answers.mission ?? "mission"}`, "mission"],
            ["You're up. Day started.", "ok"],
          ].map(([t, k]) => (
            <View key={t} style={styles.timelineRow}>
              <View style={[styles.tlDot, k === "ok" && { backgroundColor: colors.green }]}>
                <Text style={{ color: "white", fontSize: 11 }}>{k === "ok" ? "✓" : k === "bell" ? "🔔" : "↑"}</Text>
              </View>
              <Text style={styles.tlText}>{t}</Text>
            </View>
          ))}
          <Text style={[styles.centerBody, { marginTop: 8 }]}>
            No snooze loops. One action, then your day starts with momentum.
          </Text>
        </View>
        <Text style={styles.section}>YOUR WAKE RECEIPT</Text>
        <WakeReceipt />
        <View style={{ alignItems: "center", marginVertical: 10 }}>
          <Text style={{ color: colors.muted2 }}>⌄</Text>
        </View>
        <PlanHeroCard time={formatTime(answers.alarmTime)} mission={answers.mission ?? "Mission"} />
        <View style={styles.planCard}>
          <Text style={[styles.centerTitle, { fontSize: 20 }]}>Rise and repeat.</Text>
          <Text style={styles.centerBody}>Your alarm fires {answers.days.length}x a week. Build the streak.</Text>
          <View style={styles.weekRow}>
            {days.map((d, i) => (
              <View key={`${d}${i}`} style={[styles.weekDot, onDays.has(i) && styles.weekDotOn]}>
                <Text style={[styles.weekTxt, onDays.has(i) && { color: colors.white }]}>{d}</Text>
              </View>
            ))}
          </View>
        </View>
        <Text style={[styles.section, { marginTop: 22 }]}>— OTHERS LIKE YOU —</Text>
        {[
          ["Sarah M.", "I used to hit snooze for an hour every morning. Now I'm up on my first alarm and actually have time for breakfast."],
          ["James R.", "The mission feature is genius. Having one small task to complete means I can't just roll over and go back to sleep."],
        ].map(([n, q]) => (
          <View key={n} style={styles.review}>
            <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
              <View style={styles.avatar}>
                <Text style={{ fontWeight: "800" }}>{n[0]}</Text>
              </View>
              <View>
                <Text style={{ color: "#E8B923", letterSpacing: 1 }}>★★★★★  5.0</Text>
                <Text style={{ fontWeight: "800", marginTop: 2 }}>{n}</Text>
              </View>
            </View>
            <Text style={{ color: colors.muted, marginTop: 8, lineHeight: 20 }}>{q}</Text>
          </View>
        ))}
      </ScrollView>
    </Screen>
  );
}

export function ReferralScreen() {
  const { next, back } = useOnboarding();
  return (
    <Screen
      onBack={back}
      progress={1}
      footer={
        <View>
          <PrimaryButton label="Text One Friend" onPress={next} />
          <Pressable onPress={next} style={{ paddingVertical: 14 }}>
            <Text style={styles.skip}>Skip</Text>
          </Pressable>
        </View>
      }
    >
      <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
        <LinearGradient colors={["#FFB08E", "#D13A73"]} style={styles.lock}>
          <Text style={{ fontSize: 28 }}>🔒</Text>
        </LinearGradient>
        <Text style={[styles.centerTitle, { marginTop: 24 }]}>Unlock an exclusive alarm sound</Text>
        <Text style={styles.centerBody}>
          Know someone who sleeps through their alarms? Refer a friend and this alarm sound is yours.
        </Text>
        <Text style={[styles.centerBody, { color: colors.muted2 }]}>
          We'll write the text for you. Just pick one friend. No spam, no catch.
        </Text>
      </View>
    </Screen>
  );
}

export function AccountScreen() {
  const { next } = useOnboarding();
  return (
    <Screen>
      <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
        <Text style={styles.centerTitle}>Create an account</Text>
        <Text style={styles.centerBody}>Keep your alarms, streak, and badges safe.</Text>
        <View style={{ width: "100%", marginTop: 28 }}>
          <PrimaryButton label="  Sign in with Apple" onPress={next} />
          <Pressable style={styles.google} onPress={next}>
            <Text style={styles.googleText}>Continue with Google</Text>
          </Pressable>
          <Pressable onPress={next} style={{ paddingVertical: 16 }}>
            <Text style={styles.skip}>Skip for now</Text>
          </Pressable>
        </View>
      </View>
    </Screen>
  );
}

export function HomeScreen() {
  const { answers, reset } = useOnboarding();
  return (
    <Screen padded>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 24 }}>
      <View style={styles.homeTop}>
        <Text style={styles.homeBrand}>Wayk</Text>
        <View style={styles.streak}>
          <Text>🔥 2</Text>
        </View>
      </View>
      <LinearGradient colors={["#C5D4E0", "#E8C39E"]} style={styles.heroCard}>
        <Text style={{ fontWeight: "700", color: "#444" }}>Weekdays Rings In</Text>
        <Text style={{ fontSize: 34, fontWeight: "800", marginTop: 6 }}>21 hr 21 min</Text>
        <View style={styles.sleepBtn}>
          <Text>🌙  Track sleep  ›</Text>
        </View>
      </LinearGradient>
      <Text style={styles.alarmsHead}>Mission Alarms</Text>
      {[
        { when: "Weekdays", time: formatTime(answers.alarmTime), note: answers.mission ?? "Work", on: true },
        { when: "Weekends", time: "9:00 AM", note: "Weekends", on: true },
        { when: "Once", time: "12:30 PM", note: "Nap", on: false },
      ].map((a) => (
        <View key={a.when + a.time} style={[styles.alarm, !a.on && { opacity: 0.45 }]}>
          <View>
            <Text style={{ color: colors.muted, fontSize: 12 }}>{a.when}</Text>
            <Text style={{ fontSize: 28, fontWeight: "800" }}>{a.time}</Text>
            <Text style={{ color: colors.muted }}>{a.note}</Text>
          </View>
          <View style={[styles.toggle, a.on && styles.toggleOn]} />
        </View>
      ))}
      <Pressable onPress={reset} style={{ marginTop: 18 }}>
        <Text style={styles.skip}>Replay onboarding</Text>
      </Pressable>
      <View style={styles.tabBar}>
        {[
          ["⌂", "Home", true],
          ["👥", "Groups", false],
          ["▦", "Insights", false],
          ["⚙", "Settings", false],
        ].map(([icon, label, on]) => (
          <View key={label} style={styles.tabItem}>
            <Text style={{ fontSize: 18, opacity: on ? 1 : 0.4 }}>{icon}</Text>
            <Text style={[styles.tabLbl, !on && { color: colors.muted }]}>{label}</Text>
          </View>
        ))}
        <View style={styles.plus}>
          <Text style={{ fontSize: 22, fontWeight: "600" }}>+</Text>
        </View>
      </View>
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, backgroundColor: colors.bg, alignItems: "center", justifyContent: "center" },
  logo: { fontSize: 44, fontWeight: "800", letterSpacing: -1.2 },
  flag: {
    alignSelf: "flex-end",
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.card,
    alignItems: "center",
    justifyContent: "center",
  },
  hero: { fontSize: 34, lineHeight: 40, fontWeight: "800", letterSpacing: -0.8, marginTop: 18 },
  heroSub: { marginTop: 10, fontSize: 16, color: colors.muted },
  footMuted: { textAlign: "center", color: colors.muted, marginTop: 12, fontSize: 13 },
  footLine: { textAlign: "center", color: colors.muted, marginTop: 6, fontSize: 13 },
  link: { color: colors.text, fontWeight: "800" },
  modalDim: { flex: 1, backgroundColor: "rgba(0,0,0,0.28)", alignItems: "center", justifyContent: "center", padding: 28 },
  att: { backgroundColor: colors.white, borderRadius: 22, padding: 20, width: "100%", alignItems: "center" },
  appIcon: { marginBottom: 12 },
  attTitle: { fontSize: 16, fontWeight: "700", textAlign: "center", lineHeight: 22 },
  attBody: { fontSize: 13, color: colors.muted, textAlign: "center", marginTop: 10, lineHeight: 18 },
  attBtn: { marginTop: 10, backgroundColor: "#EFEFF4", borderRadius: 12, width: "100%", paddingVertical: 12, alignItems: "center" },
  attBtnText: { fontWeight: "600" },
  sheetDim: { flex: 1, backgroundColor: "rgba(0,0,0,0.38)" },
  sheet: {
    backgroundColor: colors.white,
    borderTopLeftRadius: radius.sheet,
    borderTopRightRadius: radius.sheet,
    paddingHorizontal: 20,
    paddingTop: 8,
    overflow: "hidden",
  },
  grab: { width: 36, height: 5, borderRadius: 3, backgroundColor: "#D1D1D6", alignSelf: "center", marginBottom: 10 },
  sheetHead: { flexDirection: "row", alignItems: "center", marginBottom: 4 },
  close: { width: 36, height: 36, borderRadius: 18, backgroundColor: "#F2F2F7", alignItems: "center", justifyContent: "center" },
  sheetTitle: { flex: 1, textAlign: "center", fontWeight: "800", fontSize: 18 },
  langRow: { flexDirection: "row", alignItems: "center", gap: 14, paddingVertical: 15, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: "#EFEFEF" },
  langName: { flex: 1, fontSize: 17, fontWeight: "600" },
  greenCheck: { width: 24, height: 24, borderRadius: 12, backgroundColor: colors.green, alignItems: "center", justifyContent: "center" },
  centerTitle: { fontSize: 28, fontWeight: "800", textAlign: "center", letterSpacing: -0.5, color: colors.text },
  centerBody: { marginTop: 12, fontSize: 16, lineHeight: 23, color: colors.muted, textAlign: "center" },
  gain: { marginTop: 16, fontSize: 20, fontWeight: "800", color: colors.green },
  gainSub: { marginTop: 6, fontSize: 16, color: colors.muted },
  quote: { fontSize: 28, lineHeight: 36, textAlign: "center", fontStyle: "italic", fontWeight: "600" },
  author: { marginTop: 16, color: colors.muted, fontSize: 16 },
  missionIcon: { width: 40, height: 40, borderRadius: 12, alignItems: "center", justifyContent: "center" },
  seg: { flexDirection: "row", backgroundColor: colors.card, borderRadius: 14, padding: 4, marginTop: 22 },
  segBtn: { flex: 1, paddingVertical: 10, alignItems: "center", borderRadius: 12 },
  segOn: { backgroundColor: colors.white },
  segText: { fontWeight: "700", color: colors.muted },
  stepperCard: { marginTop: 22, backgroundColor: colors.white, borderRadius: 22, padding: 22, borderWidth: 1, borderColor: "#EFEFEF" },
  stepper: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  roundBtn: { width: 52, height: 52, borderRadius: 26, backgroundColor: colors.black, alignItems: "center", justifyContent: "center" },
  roundTxt: { color: "white", fontSize: 28, marginTop: -2 },
  stepVal: { fontSize: 48, fontWeight: "800" },
  stepHint: { textAlign: "center", color: colors.muted, marginTop: 16 },
  group: { marginTop: 10, marginBottom: 6, color: colors.muted, fontSize: 12, letterSpacing: 1, fontWeight: "700" },
  swatch: { width: 22, height: 22, borderRadius: 11 },
  soundRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingVertical: 14,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "#EFEFEF",
  },
  soundOn: {},
  soundName: { flex: 1, fontSize: 17, fontWeight: "600", color: colors.text },
  playBtn: { width: 28, height: 28, alignItems: "center", justifyContent: "center" },
  radioMini: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 1.5,
    borderColor: "#D1D1D6",
    alignItems: "center",
    justifyContent: "center",
  },
  radioMiniOn: { backgroundColor: colors.black, borderColor: colors.black },
  skip: { textAlign: "center", color: colors.muted, fontSize: 16 },
  pct: { fontSize: 44, fontWeight: "800" },
  buildTitle: { fontSize: 22, fontWeight: "800", marginTop: 6, textAlign: "center" },
  buildTrack: { height: 8, width: "100%", backgroundColor: colors.track, borderRadius: 99, overflow: "hidden", marginTop: 18 },
  buildStatus: { alignSelf: "flex-start", color: colors.muted, marginTop: 10, fontSize: 13 },
  checkCard: { width: "100%", marginTop: 22, backgroundColor: colors.white, borderRadius: 18, borderWidth: 1, borderColor: "#EFEFEF" },
  checkRow: { flexDirection: "row", alignItems: "center", paddingHorizontal: 16, paddingVertical: 14, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: "#EFEFEF" },
  checkTitle: { fontWeight: "800", fontSize: 15 },
  checkSub: { color: colors.muted, marginTop: 2, fontSize: 13 },
  checkDot: { width: 24, height: 24, borderRadius: 12, borderWidth: 1.5, borderColor: "#D1D1D6" },
  checkDotOn: { backgroundColor: colors.green, borderColor: colors.green, alignItems: "center", justifyContent: "center" },
  chips: { flexDirection: "row", flexWrap: "wrap", justifyContent: "center", gap: 8, marginTop: 14 },
  chip: { backgroundColor: colors.card, borderRadius: 99, paddingHorizontal: 10, paddingVertical: 6 },
  chipText: { fontSize: 12, fontWeight: "600" },
  section: { textAlign: "center", color: colors.muted2, letterSpacing: 1, fontSize: 11, fontWeight: "700", marginTop: 22, marginBottom: 10 },
  planCard: { backgroundColor: colors.white, borderRadius: 20, padding: 16, borderWidth: 1, borderColor: "#EFEFEF" },
  timelineRow: { flexDirection: "row", alignItems: "center", gap: 12, marginBottom: 14 },
  tlDot: { width: 28, height: 28, borderRadius: 14, backgroundColor: colors.black, alignItems: "center", justifyContent: "center" },
  tlText: { fontWeight: "800", fontSize: 15 },
  review: { backgroundColor: colors.white, borderRadius: 18, padding: 16, marginBottom: 10, borderWidth: 1, borderColor: "#EFEFEF" },
  avatar: { width: 36, height: 36, borderRadius: 18, backgroundColor: "#EEE", alignItems: "center", justifyContent: "center" },
  weekRow: { flexDirection: "row", justifyContent: "space-between", marginTop: 16 },
  weekDot: {
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 1.5,
    borderColor: "#111",
    alignItems: "center",
    justifyContent: "center",
  },
  weekDotOn: { backgroundColor: colors.black },
  weekTxt: { fontWeight: "700", fontSize: 12, color: colors.text },
  lock: { width: 88, height: 88, borderRadius: 26, alignItems: "center", justifyContent: "center" },
  google: { height: 56, borderRadius: 999, borderWidth: 1, borderColor: "#E5E5EA", alignItems: "center", justifyContent: "center", marginTop: 12 },
  googleText: { fontSize: 17, fontWeight: "700" },
  homeTop: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  homeBrand: { fontSize: 32, fontWeight: "800" },
  streak: { backgroundColor: colors.white, borderRadius: 99, paddingHorizontal: 12, paddingVertical: 6, borderWidth: 1, borderColor: "#EEE" },
  heroCard: { borderRadius: 24, padding: 20, marginTop: 16, minHeight: 150, justifyContent: "flex-end" },
  sleepBtn: { alignSelf: "center", backgroundColor: "rgba(255,255,255,0.7)", borderRadius: 99, paddingHorizontal: 12, paddingVertical: 6, marginTop: 12 },
  alarmsHead: { marginTop: 22, marginBottom: 8, fontWeight: "800", fontSize: 16 },
  alarm: { backgroundColor: colors.white, borderRadius: 20, padding: 16, marginBottom: 10, flexDirection: "row", justifyContent: "space-between", alignItems: "center", borderWidth: 1, borderColor: "#EFEFEF" },
  toggle: { width: 48, height: 28, borderRadius: 14, backgroundColor: "#E5E5EA" },
  toggleOn: { backgroundColor: colors.green },
  tabBar: {
    marginTop: 18,
    backgroundColor: colors.white,
    borderRadius: 22,
    paddingVertical: 10,
    paddingHorizontal: 8,
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#EEE",
  },
  tabItem: { flex: 1, alignItems: "center", gap: 2 },
  tabLbl: { fontSize: 10, fontWeight: "700" },
  plus: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "#F4F4F5",
    alignItems: "center",
    justifyContent: "center",
  },
});
