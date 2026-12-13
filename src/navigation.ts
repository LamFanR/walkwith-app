import type { Dispatch, SetStateAction } from "react";

import type { PaymentMethod, User } from "./api";

export type ScreenName =
  | "Splash"
  | "Welcome"
  | "LoginPhone"
  | "LoginCode"
  | "Home"
  | "Symptom"
  | "PractitionerList"
  | "PractitionerDetail"
  | "Booking"
  | "Record"
  | "Fee"
  | "Pay"
  | "MyHome"
  | "Notifications"
  | "Settings"
  | "HelpStuck"
  | "EscortService"
  | "EscortList"
  | "EscortBook"
  | "EscortLive"
  | "AIAssistant"
  | "CallHub"
  | "CallLive"
  | "FamilyHome"
  | "FamilyLiveTrack"
  | "FamilyHelpInbox"
  | "FamilyRemoteBook"
  | "FamilyCareSummary";

export type Language = "yue" | "zh";

export type ElderTabKey = "home" | "doctors" | "ai" | "call" | "me";
export type FamilyTabKey = "fHome" | "fTrack" | "fHelp" | "fBook" | "fReport";
export type AnyTabKey = ElderTabKey | FamilyTabKey;

export type RouteParams = {
  Splash: undefined;
  Welcome: undefined;
  LoginPhone: undefined;
  LoginCode: { phone: string; demoCode?: string };
  Home: undefined;
  Symptom: { autoListen?: boolean } | undefined;
  PractitionerList: { bodyPart?: string; district?: string } | undefined;
  PractitionerDetail: { id: number };
  Booking: {
    practitionerId: number;
    name?: string;
    feeMin?: number;
    feeMax?: number;
  };
  Record: undefined;
  Fee: {
    bookingId?: number;
    practitionerId?: number;
    consultFee: number;
    medicineFee: number;
    rideFee: number;
    practitionerName?: string;
  };
  Pay: {
    bookingId?: number;
    consultFee: number;
    medicineFee: number;
    rideFee: number;
    method: PaymentMethod;
    practitionerName?: string;
  };
  MyHome: undefined;
  Notifications: undefined;
  Settings: undefined;
  HelpStuck: undefined;
  EscortService: undefined;
  EscortList: { serviceType?: string } | undefined;
  EscortBook: { escortId: number; serviceType?: string };
  EscortLive: undefined;
  AIAssistant: undefined;
  CallHub: undefined;
  CallLive: { name: string; role: string; phone?: string };
  FamilyHome: undefined;
  FamilyLiveTrack: undefined;
  FamilyHelpInbox: undefined;
  FamilyRemoteBook: undefined;
  FamilyCareSummary: undefined;
};

export type Route = { name: ScreenName; params?: Record<string, unknown> };

export type Nav = {
  go: <N extends ScreenName>(name: N, params?: RouteParams[N]) => void;
  back: () => void;
  reset: <N extends ScreenName>(name: N, params?: RouteParams[N]) => void;
  tab: (key: AnyTabKey) => void;
  params: Record<string, unknown>;
  canGoBack: boolean;
};

export type Session = {
  token: string | null;
  phone: string;
  user: User | null;
};

export type AppSettings = {
  bigText: boolean;
  language: Language;
  familyHelp: boolean;
};

export type ScreenProps = {
  nav: Nav;
  params: Record<string, unknown>;
  session: Session;
  setSession: Dispatch<SetStateAction<Session>>;
  settings: AppSettings;
  setSettings: Dispatch<SetStateAction<AppSettings>>;
};
