import React, { useMemo, useState } from "react";
import { ActivityIndicator, StyleSheet, Text, View } from "react-native";
import { NotoSansTC_400Regular } from "@expo-google-fonts/noto-sans-tc/400Regular";
import { NotoSansTC_500Medium } from "@expo-google-fonts/noto-sans-tc/500Medium";
import { NotoSansTC_700Bold } from "@expo-google-fonts/noto-sans-tc/700Bold";
import { NotoSerifTC_900Black } from "@expo-google-fonts/noto-serif-tc/900Black";
import { useFonts } from "expo-font";
import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider } from "react-native-safe-area-context";

import { DEMO_USER } from "./src/api";
import type {
  AnyTabKey,
  AppSettings,
  Nav,
  Route,
  RouteParams,
  ScreenName,
  ScreenProps,
  Session,
} from "./src/navigation";
import { colors, fonts } from "./src/theme";

import SplashScreen from "./src/screens/SplashScreen";
import WelcomeScreen from "./src/screens/WelcomeScreen";
import LoginPhoneScreen from "./src/screens/LoginPhoneScreen";
import LoginCodeScreen from "./src/screens/LoginCodeScreen";
import HomeScreen from "./src/screens/HomeScreen";
import SymptomScreen from "./src/screens/SymptomScreen";
import PractitionerListScreen from "./src/screens/PractitionerListScreen";
import PractitionerDetailScreen from "./src/screens/PractitionerDetailScreen";
import BookingScreen from "./src/screens/BookingScreen";
import RecordScreen from "./src/screens/RecordScreen";
import FeeScreen from "./src/screens/FeeScreen";
import PayScreen from "./src/screens/PayScreen";
import MyHomeScreen from "./src/screens/MyHomeScreen";
import NotificationsScreen from "./src/screens/NotificationsScreen";
import SettingsScreen from "./src/screens/SettingsScreen";
import HelpStuckScreen from "./src/screens/HelpStuckScreen";
import EscortServiceScreen from "./src/screens/EscortServiceScreen";
import EscortListScreen from "./src/screens/EscortListScreen";
import EscortBookScreen from "./src/screens/EscortBookScreen";
import EscortLiveScreen from "./src/screens/EscortLiveScreen";
import AIAssistantScreen from "./src/screens/AIAssistantScreen";
import CallHubScreen from "./src/screens/CallHubScreen";
import CallLiveScreen from "./src/screens/CallLiveScreen";
import FamilyHomeScreen from "./src/screens/FamilyHomeScreen";
import FamilyLiveTrackScreen from "./src/screens/FamilyLiveTrackScreen";
import FamilyHelpInboxScreen from "./src/screens/FamilyHelpInboxScreen";
import FamilyRemoteBookScreen from "./src/screens/FamilyRemoteBookScreen";
import FamilyCareSummaryScreen from "./src/screens/FamilyCareSummaryScreen";

const registry: Record<ScreenName, React.ComponentType<ScreenProps>> = {
  Splash: SplashScreen,
  Welcome: WelcomeScreen,
  LoginPhone: LoginPhoneScreen,
  LoginCode: LoginCodeScreen,
  Home: HomeScreen,
  Symptom: SymptomScreen,
  PractitionerList: PractitionerListScreen,
  PractitionerDetail: PractitionerDetailScreen,
  Booking: BookingScreen,
  Record: RecordScreen,
  Fee: FeeScreen,
  Pay: PayScreen,
  MyHome: MyHomeScreen,
  Notifications: NotificationsScreen,
  Settings: SettingsScreen,
  HelpStuck: HelpStuckScreen,
  EscortService: EscortServiceScreen,
  EscortList: EscortListScreen,
  EscortBook: EscortBookScreen,
  EscortLive: EscortLiveScreen,
  AIAssistant: AIAssistantScreen,
  CallHub: CallHubScreen,
  CallLive: CallLiveScreen,
  FamilyHome: FamilyHomeScreen,
  FamilyLiveTrack: FamilyLiveTrackScreen,
  FamilyHelpInbox: FamilyHelpInboxScreen,
  FamilyRemoteBook: FamilyRemoteBookScreen,
  FamilyCareSummary: FamilyCareSummaryScreen,
};

const initialSession: Session = {
  token: "u1",
  phone: DEMO_USER.phone,
  user: DEMO_USER,
};

const initialSettings: AppSettings = {
  bigText: false,
  language: "yue",
  familyHelp: true,
};

export default function App() {
  const [fontsLoaded, fontError] = useFonts({
    NotoSerifTC_900Black,
    NotoSansTC_400Regular,
    NotoSansTC_500Medium,
    NotoSansTC_700Bold,
  });
  const [stack, setStack] = useState<Route[]>([{ name: "Splash" }]);
  const [session, setSession] = useState<Session>(initialSession);
  const [settings, setSettings] = useState<AppSettings>(initialSettings);

  const current = stack[stack.length - 1] ?? { name: "Splash" as ScreenName };

  const nav = useMemo<Nav>(() => {
    const go = <N extends ScreenName,>(
      name: N,
      params?: RouteParams[N]
    ) => {
      setStack((prev) => [
        ...prev,
        { name, params: params as Record<string, unknown> | undefined },
      ]);
    };

    const reset = <N extends ScreenName,>(
      name: N,
      params?: RouteParams[N]
    ) => {
      setStack([
        { name, params: params as Record<string, unknown> | undefined },
      ]);
    };

    const tab = (key: AnyTabKey) => {
      switch (key) {
        case "home":
          reset("Home");
          break;
        case "doctors":
          reset("PractitionerList", {});
          break;
        case "ai":
          reset("AIAssistant");
          break;
        case "call":
          reset("CallHub");
          break;
        case "me":
          reset("MyHome");
          break;
        case "fHome":
          reset("FamilyHome");
          break;
        case "fTrack":
          reset("FamilyLiveTrack");
          break;
        case "fHelp":
          reset("FamilyHelpInbox");
          break;
        case "fBook":
          reset("FamilyRemoteBook");
          break;
        case "fReport":
          reset("FamilyCareSummary");
          break;
      }
    };

    return {
      go,
      reset,
      tab,
      back: () =>
        setStack((prev) => (prev.length > 1 ? prev.slice(0, -1) : prev)),
      params: current.params ?? {},
      canGoBack: stack.length > 1,
    };
  }, [current.params, stack.length]);

  if (!fontsLoaded && !fontError) {
    return (
      <View style={styles.boot}>
        <View style={styles.bootMark}>
          <Text style={styles.bootGlyph}>同</Text>
        </View>
        <Text style={styles.bootBrand}>WalkWith</Text>
        <Text style={styles.bootTagline}>同行</Text>
        <ActivityIndicator color={colors.accent} style={styles.bootSpinner} />
      </View>
    );
  }

  const Screen = registry[current.name] ?? HomeScreen;

  return (
    <SafeAreaProvider>
      <StatusBar style="light" backgroundColor={colors.ink} />
      <View style={styles.root}>
        <Screen
          key={`${current.name}-${stack.length}`}
          nav={nav}
          params={current.params ?? {}}
          session={session}
          setSession={setSession}
          settings={settings}
          setSettings={setSettings}
        />
      </View>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.ink,
  },
  boot: {
    flex: 1,
    backgroundColor: colors.ink,
    alignItems: "center",
    justifyContent: "center",
  },
  bootMark: {
    width: 92,
    height: 92,
    borderRadius: 24,
    borderWidth: 2,
    borderColor: "rgba(244, 241, 235, 0.34)",
    alignItems: "center",
    justifyContent: "center",
  },
  bootGlyph: {
    fontFamily: fonts.display,
    fontSize: 46,
    lineHeight: 56,
    color: colors.paper,
  },
  bootBrand: {
    marginTop: 20,
    fontFamily: fonts.uiBold,
    fontSize: 18,
    lineHeight: 24,
    letterSpacing: 4,
    color: colors.greenSoft,
  },
  bootTagline: {
    marginTop: 4,
    fontFamily: fonts.display,
    fontSize: 30,
    lineHeight: 40,
    letterSpacing: 8,
    color: colors.paper,
  },
  bootSpinner: {
    marginTop: 30,
  },
});
