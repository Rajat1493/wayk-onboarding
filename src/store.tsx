import { createContext, useCallback, useContext, useMemo, useRef, useState, type ReactNode } from "react";

export type ClockTime = { hour: number; minute: number; period: "AM" | "PM" };

export type Answers = {
  language: string;
  morningPerson: string | null;
  ageRange: string | null;
  gender: string | null;
  bedReason: string | null;
  alarmCount: string | null;
  wouldWake: string | null;
  backToSleep: string | null;
  nightFeeling: string | null;
  wakeFeeling: string | null;
  awakeTime: string | null;
  usualTime: ClockTime;
  targetTime: ClockTime;
  mission: string | null;
  pushupMode: "time" | "reps";
  pushupValue: number;
  alarmTime: ClockTime;
  days: string[];
  sound: string | null;
  alarmDuring: string | null;
  source: string | null;
  signed: boolean;
};

export const STEPS = [
  "splash",
  "intro",
  "welcome",
  "morningPerson",
  "age",
  "gender",
  "bedReason",
  "groggy",
  "alarmCount",
  "wouldWake",
  "backToSleep",
  "compare",
  "nightFeeling",
  "wakeFeeling",
  "awakeTime",
  "biology",
  "usualTime",
  "targetTime",
  "targetSummary",
  "quote",
  "mission",
  "missionSetup",
  "missionWhy",
  "alarmTime",
  "days",
  "sound",
  "alarmDuring",
  "source",
  "gauge",
  "notifications",
  "commitment",
  "building",
  "plan",
  "referral",
  "account",
  "home",
] as const;

export type Step = (typeof STEPS)[number];

const PROGRESS_STEPS: Step[] = [
  "morningPerson",
  "age",
  "gender",
  "bedReason",
  "groggy",
  "alarmCount",
  "wouldWake",
  "backToSleep",
  "compare",
  "nightFeeling",
  "wakeFeeling",
  "awakeTime",
  "biology",
  "usualTime",
  "targetTime",
  "targetSummary",
  "quote",
  "mission",
  "missionSetup",
  "missionWhy",
  "alarmTime",
  "days",
  "sound",
  "alarmDuring",
  "source",
  "gauge",
  "notifications",
  "commitment",
];

const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri"];

const initialAnswers: Answers = {
  language: "English",
  morningPerson: null,
  ageRange: null,
  gender: null,
  bedReason: null,
  alarmCount: null,
  wouldWake: null,
  backToSleep: null,
  nightFeeling: null,
  wakeFeeling: null,
  awakeTime: null,
  usualTime: { hour: 7, minute: 30, period: "AM" },
  targetTime: { hour: 7, minute: 30, period: "AM" },
  mission: null,
  pushupMode: "time",
  pushupValue: 30,
  alarmTime: { hour: 7, minute: 30, period: "AM" },
  days: [...WEEKDAYS],
  sound: null,
  alarmDuring: null,
  source: null,
  signed: false,
};

type Store = {
  step: Step;
  answers: Answers;
  showAtt: boolean;
  showLanguage: boolean;
  progress: number;
  setAnswer: <K extends keyof Answers>(key: K, value: Answers[K]) => void;
  next: () => void;
  back: () => void;
  go: (step: Step) => void;
  setShowAtt: (v: boolean) => void;
  setShowLanguage: (v: boolean) => void;
  reset: () => void;
};

const Ctx = createContext<Store | null>(null);

export function formatTime(t: ClockTime) {
  return `${t.hour}:${String(t.minute).padStart(2, "0")} ${t.period}`;
}

function isPhysical(mission: string | null) {
  return mission === "Push Ups" || mission === "Squats";
}

function nextStep(step: Step, answers: Answers): Step {
  const i = STEPS.indexOf(step);
  let n = STEPS[Math.min(i + 1, STEPS.length - 1)];
  if ((n === "missionSetup" || n === "missionWhy") && !isPhysical(answers.mission)) {
    n = "alarmTime";
  }
  return n;
}

function prevStep(step: Step, answers: Answers): Step {
  const i = STEPS.indexOf(step);
  let p = STEPS[Math.max(i - 1, 0)];
  if ((p === "missionSetup" || p === "missionWhy") && !isPhysical(answers.mission)) {
    p = "mission";
  }
  return p;
}

export function OnboardingProvider({ children }: { children: ReactNode }) {
  const [step, setStep] = useState<Step>("splash");
  const [answers, setAnswers] = useState<Answers>(initialAnswers);
  const [showAtt, setShowAtt] = useState(true);
  const [showLanguage, setShowLanguage] = useState(false);

  const answersRef = useRef(answers);
  answersRef.current = answers;

  const progress = useMemo(() => {
    const i = PROGRESS_STEPS.indexOf(step);
    if (i < 0) return 0;
    return (i + 1) / PROGRESS_STEPS.length;
  }, [step]);

  const setAnswer = useCallback(<K extends keyof Answers>(key: K, value: Answers[K]) => {
    setAnswers((s) => ({ ...s, [key]: value }));
  }, []);

  const next = useCallback(() => setStep((s) => nextStep(s, answersRef.current)), []);
  const back = useCallback(() => setStep((s) => prevStep(s, answersRef.current)), []);
  const reset = useCallback(() => {
    setAnswers(initialAnswers);
    setStep("splash");
    setShowAtt(true);
  }, []);

  const value: Store = {
    step,
    answers,
    showAtt,
    showLanguage,
    progress,
    setAnswer,
    next,
    back,
    go: setStep,
    setShowAtt,
    setShowLanguage,
    reset,
  };

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useOnboarding() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("OnboardingProvider missing");
  return ctx;
}
