import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import type { AnyTabKey, ElderTabKey, FamilyTabKey } from "../navigation";
import { colors, fonts } from "../theme";
import { Icon, type IconName } from "./WalkWithIcon";

export type TabKey = AnyTabKey;

type Props = {
  active: AnyTabKey;
  onNavigate: (key: AnyTabKey) => void;
  mode?: "elder" | "family";
};

type TabDef = {
  key: AnyTabKey;
  icon: IconName;
  label: string;
  center?: boolean;
  greenAccent?: boolean;
};

const elderTabs: TabDef[] = [
  { key: "home" as ElderTabKey, icon: "home", label: "首頁" },
  { key: "doctors" as ElderTabKey, icon: "search", label: "搵醫師" },
  { key: "ai" as ElderTabKey, icon: "assistant", label: "AI助手", center: true },
  { key: "call" as ElderTabKey, icon: "phone", label: "打電話", greenAccent: true },
  { key: "me" as ElderTabKey, icon: "person", label: "我的" },
];

const familyTabs: TabDef[] = [
  { key: "fHome" as FamilyTabKey, icon: "home", label: "總覽" },
  { key: "fTrack" as FamilyTabKey, icon: "pin", label: "追蹤" },
  { key: "fHelp" as FamilyTabKey, icon: "support", label: "求助", center: true },
  { key: "fBook" as FamilyTabKey, icon: "calendar", label: "代約", greenAccent: true },
  { key: "fReport" as FamilyTabKey, icon: "records", label: "報告" },
];

export function TabBar({ active, onNavigate, mode = "elder" }: Props) {
  const insets = useSafeAreaInsets();
  const items = mode === "family" ? familyTabs : elderTabs;

  return (
    <View
      style={[styles.bar, { paddingBottom: Math.max(insets.bottom, 8) }]}
      accessibilityRole="tablist"
    >
      {items.map((tab) => {
        const selected = tab.key === active;

        if (tab.center) {
          return (
            <Pressable
              key={tab.key}
              accessibilityRole="tab"
              accessibilityLabel={tab.label}
              accessibilityState={{ selected }}
              onPress={() => onNavigate(tab.key)}
              style={({ pressed }) => [
                styles.tab,
                styles.centerTabWrap,
                pressed ? styles.pressed : null,
              ]}
            >
              <View style={[styles.centerOuter, selected ? styles.centerOuterActive : null]}>
                <View style={styles.centerCircle}>
                  <Icon name={tab.icon} size={24} color={colors.white} strokeWidth={2} />
                </View>
              </View>
              <Text style={[styles.label, styles.centerLabel]}>{tab.label}</Text>
            </Pressable>
          );
        }

        const isGreen = Boolean(tab.greenAccent);
        const pillStyle = isGreen
          ? selected
            ? styles.pillGreenSolid
            : styles.pillGreenSoft
          : selected
            ? styles.pillRedSoft
            : styles.pillPlain;

        const glyphColor = isGreen
          ? selected
            ? colors.white
            : colors.primaryGreen
          : selected
            ? colors.accent
            : colors.body;

        const labelColor = isGreen
          ? colors.primaryGreen
          : selected
            ? colors.accent
            : colors.muted;

        return (
          <Pressable
            key={tab.key}
            accessibilityRole="tab"
            accessibilityLabel={tab.label}
            accessibilityState={{ selected }}
            onPress={() => onNavigate(tab.key)}
            style={({ pressed }) => [styles.tab, pressed ? styles.pressed : null]}
          >
            <View style={[styles.pill, pillStyle]}>
              <Icon name={tab.icon} size={21} color={glyphColor} strokeWidth={1.9} />
            </View>
            <Text
              numberOfLines={1}
              style={[
                styles.label,
                { color: labelColor },
                selected || isGreen ? styles.labelBold : null,
              ]}
            >
              {tab.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: "row",
    alignItems: "flex-end",
    backgroundColor: colors.card,
    borderTopWidth: 1,
    borderTopColor: colors.line,
    paddingTop: 8,
    paddingHorizontal: 6,
  },
  tab: {
    flex: 1,
    alignItems: "center",
    justifyContent: "flex-end",
    gap: 3,
  },
  centerTabWrap: {
    marginTop: -22,
  },
  pressed: {
    opacity: 0.78,
  },
  pill: {
    width: 46,
    height: 30,
    borderRadius: 6,
    alignItems: "center",
    justifyContent: "center",
  },
  pillPlain: {
    backgroundColor: "transparent",
  },
  pillRedSoft: {
    backgroundColor: colors.accentWash,
  },
  pillGreenSoft: {
    backgroundColor: colors.greenWash,
  },
  pillGreenSolid: {
    backgroundColor: colors.primaryGreen,
  },
  glyph: {
    fontSize: 20,
    lineHeight: 24,
  },
  centerOuter: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: colors.card,
    borderWidth: 2,
    borderColor: colors.line,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: colors.ink,
    shadowOpacity: 0.14,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 4,
  },
  centerOuterActive: {
    borderColor: colors.accent,
  },
  centerCircle: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: colors.accent,
    alignItems: "center",
    justifyContent: "center",
  },
  centerGlyph: {
    fontSize: 22,
    lineHeight: 26,
    color: colors.white,
  },
  label: {
    fontFamily: fonts.uiMedium,
    fontSize: 13,
    lineHeight: 18,
    color: colors.muted,
  },
  labelBold: {
    fontFamily: fonts.uiBold,
  },
  centerLabel: {
    fontFamily: fonts.uiBold,
    color: colors.accent,
  },
});
