import { StatusBar } from "expo-status-bar";
import type { JSX } from "react";
import { Platform, StyleSheet, View } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { OnboardingProvider, useOnboarding, type Step } from "./src/store";
import { IntroScreen } from "./src/Intro";
import {
  AccountScreen,
  AgeScreen,
  AlarmCountScreen,
  AlarmDuringScreen,
  AlarmTimeScreen,
  AwakeTimeScreen,
  BackToSleepScreen,
  BedReasonScreen,
  BiologyScreen,
  BuildingScreen,
  CommitmentScreen,
  CompareScreen,
  DaysScreen,
  GaugeScreen,
  GenderScreen,
  GroggyScreen,
  HomeScreen,
  LanguageSheet,
  MissionScreen,
  MissionSetupScreen,
  MissionWhyScreen,
  MorningPersonScreen,
  NightFeelingScreen,
  NotificationsScreen,
  PlanScreen,
  QuoteScreen,
  ReferralScreen,
  SoundScreen,
  SourceScreen,
  SplashScreen,
  TargetSummaryScreen,
  TargetTimeScreen,
  UsualTimeScreen,
  WakeFeelingScreen,
  WelcomeScreen,
  WouldWakeScreen,
} from "./src/screens";

const MAP: Record<Step, () => JSX.Element> = {
  splash: SplashScreen,
  intro: IntroScreen,
  welcome: WelcomeScreen,
  morningPerson: MorningPersonScreen,
  age: AgeScreen,
  gender: GenderScreen,
  bedReason: BedReasonScreen,
  groggy: GroggyScreen,
  alarmCount: AlarmCountScreen,
  wouldWake: WouldWakeScreen,
  backToSleep: BackToSleepScreen,
  compare: CompareScreen,
  nightFeeling: NightFeelingScreen,
  wakeFeeling: WakeFeelingScreen,
  awakeTime: AwakeTimeScreen,
  biology: BiologyScreen,
  usualTime: UsualTimeScreen,
  targetTime: TargetTimeScreen,
  targetSummary: TargetSummaryScreen,
  quote: QuoteScreen,
  mission: MissionScreen,
  missionSetup: MissionSetupScreen,
  missionWhy: MissionWhyScreen,
  alarmTime: AlarmTimeScreen,
  days: DaysScreen,
  sound: SoundScreen,
  alarmDuring: AlarmDuringScreen,
  source: SourceScreen,
  gauge: GaugeScreen,
  notifications: NotificationsScreen,
  commitment: CommitmentScreen,
  building: BuildingScreen,
  plan: PlanScreen,
  referral: ReferralScreen,
  account: AccountScreen,
  home: HomeScreen,
};

function Root() {
  const { step } = useOnboarding();
  const Screen = MAP[step];
  return <Screen />;
}

export default function App() {
  const app = (
    <SafeAreaProvider>
      <OnboardingProvider>
        <StatusBar style="dark" />
        <Root />
        <LanguageSheet />
      </OnboardingProvider>
    </SafeAreaProvider>
  );

  if (Platform.OS !== "web") return app;

  return (
    <View style={web.page}>
      <View style={web.phone}>{app}</View>
    </View>
  );
}

const web = StyleSheet.create({
  page: {
    flex: 1,
    minHeight: "100%" as unknown as number,
    backgroundColor: "#EFEAE2",
    alignItems: "center",
    justifyContent: "center",
  },
  phone: {
    width: 390,
    height: 844,
    backgroundColor: "#fff",
    overflow: "hidden",
    borderRadius: 40,
    borderWidth: 10,
    borderColor: "#1C1C1E",
    shadowColor: "#000",
    shadowOpacity: 0.25,
    shadowRadius: 40,
    shadowOffset: { width: 0, height: 18 },
  },
});
