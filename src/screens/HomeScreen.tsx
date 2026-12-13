import React, { useEffect, useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

import { api, type EscortBooking } from "../api";
import { greeting } from "../format";
import type { ScreenProps } from "../navigation";
import { colors, fonts, layout } from "../theme";
import { Card, Header, TabBar } from "../ui";

export default function HomeScreen({
  nav,
  session,
  settings,
}: ScreenProps) {
  const name = session.user?.name?.trim() || "容姨";
  const [escort, setEscort] = useState<EscortBooking | null>(null);

  useEffect(() => {
    api.activeEscort().then(setEscort).catch(() => {});
  }, []);

  return (
    <View style={styles.page}>
      <Header
        badge="同行 WalkWith"
        title={`${greeting()}，${name}`}
        subtitle="邊度唔舒服？撳掣講嘢、搵醫師或約陪診。"
        glyph="同"
        big={settings.bigText}
      />

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Gold Active Appointment Banner */}
        <Pressable
          accessibilityRole="button"
          onPress={() => nav.go("EscortLive")}
          style={({ pressed }) => [
            styles.goldBanner,
            pressed ? styles.pressed : null,
          ]}
        >
          <View style={styles.goldIconBox}>
            <Text style={styles.goldIcon}>📅</Text>
          </View>
          <View style={styles.bannerCopy}>
            <Text style={styles.goldTitle}>
              {escort ? `${escort.date} ${escort.time} 睇陳惠貞醫師` : "今日 2:30 睇陳惠貞醫師"}
            </Text>
            <Text style={styles.goldSub}>
              {escort ? `${escort.escortName}陪診中・撳呢度睇進度` : "李姑娘陪診中・撳呢度睇進度"}
            </Text>
          </View>
          <Text style={styles.goldChevron}>›</Text>
        </Pressable>

        {/* Big Terracotta Voice Hero CTA */}
        <Pressable
          accessibilityRole="button"
          onPress={() => nav.go("Symptom", { autoListen: true })}
          style={({ pressed }) => [
            styles.voiceHeroWrap,
            pressed ? styles.heroPressed : null,
          ]}
        >
          <View style={styles.voiceCircle}>
            <Text style={styles.voiceMic}>🎙</Text>
          </View>
          <View style={styles.voiceCopy}>
            <Text style={[styles.voiceTitle, settings.bigText ? styles.voiceTitleBig : null]}>
              撳住用廣東話講
            </Text>
            <Text style={styles.voiceSub}>唔使打字，講出邊度唔舒服就得</Text>
          </View>
        </Pressable>

        {/* 2-Column Square Action Cards */}
        <View style={styles.twoCol}>
          <Card
            style={styles.squareCard}
            onPress={() => nav.go("PractitionerList", {})}
          >
            <View style={[styles.sqIconBox, styles.sqIconRed]}>
              <Text style={styles.sqIconTextRed}>醫</Text>
            </View>
            <View style={styles.sqCopy}>
              <Text style={styles.sqTitle}>自己揀醫師</Text>
              <Text style={styles.sqSub}>無樓梯・女醫師</Text>
            </View>
          </Card>

          <Pressable
            accessibilityRole="button"
            onPress={() => nav.go("EscortService")}
            style={({ pressed }) => [
              styles.squareCardGreen,
              pressed ? styles.pressed : null,
            ]}
          >
            <View style={styles.sqIconGreenInner}>
              <Text style={styles.sqIconTextWhite}>陪</Text>
            </View>
            <View style={styles.sqCopy}>
              <Text style={styles.sqTitleWhite}>搵陪診員</Text>
              <Text style={styles.sqSubWhite}>全程陪睇症攞藥</Text>
            </View>
          </Pressable>
        </View>

        {/* Full-Width Row: Family Edition */}
        <Card
          style={styles.rowCard}
          onPress={() => nav.reset("FamilyHome")}
        >
          <View style={[styles.rowIconBox, styles.rowIconGreen]}>
            <Text style={styles.rowIconGreenText}>家</Text>
          </View>
          <View style={styles.rowCopy}>
            <Text style={styles.rowTitle}>家人版・屋企人幫手</Text>
            <Text style={styles.rowSub}>代約診所・代俾錢・實時追蹤</Text>
          </View>
          <Text style={styles.rowChevron}>›</Text>
        </Card>

        {/* Full-Width Row: WhatsApp Help */}
        <Card
          style={styles.rowCard}
          onPress={() => nav.go("HelpStuck")}
        >
          <View style={[styles.rowIconBox, styles.rowIconRed]}>
            <Text style={styles.rowIconRedText}>助</Text>
          </View>
          <View style={styles.rowCopy}>
            <Text style={styles.rowTitle}>唔識撳？發訊息求助</Text>
            <Text style={styles.rowSub}>一鍵通知阿女，佢可以遙距幫你</Text>
          </View>
          <Text style={styles.rowChevron}>›</Text>
        </Card>
      </ScrollView>

      <TabBar active="home" onNavigate={nav.tab} mode="elder" />
    </View>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: colors.paper,
  },
  content: {
    padding: layout.pagePadding,
    paddingBottom: 28,
    gap: 14,
  },
  pressed: {
    opacity: 0.86,
    transform: [{ translateY: 1 }],
  },
  heroPressed: {
    opacity: 0.92,
    transform: [{ translateY: 3 }],
  },
  goldBanner: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    backgroundColor: colors.goldWash,
    borderWidth: 1,
    borderColor: colors.goldBorder,
    borderRadius: layout.cardRadius,
    paddingHorizontal: 14,
    paddingVertical: 14,
  },
  goldIconBox: {
    width: 36,
    height: 36,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  goldIcon: {
    fontSize: 22,
  },
  bannerCopy: {
    flex: 1,
    gap: 2,
  },
  goldTitle: {
    fontFamily: fonts.uiBold,
    fontSize: 17,
    lineHeight: 23,
    color: colors.gold,
  },
  goldSub: {
    fontFamily: fonts.ui,
    fontSize: 14,
    lineHeight: 20,
    color: colors.gold,
  },
  goldChevron: {
    fontFamily: fonts.uiBold,
    fontSize: 24,
    color: colors.gold,
  },
  voiceHeroWrap: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    backgroundColor: colors.accent,
    borderBottomWidth: 5,
    borderBottomColor: colors.accentDark,
    borderRadius: layout.cardRadius,
    paddingHorizontal: 18,
    paddingVertical: 20,
  },
  voiceCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: "rgba(255,255,255,0.16)",
    alignItems: "center",
    justifyContent: "center",
  },
  voiceMic: {
    fontSize: 26,
  },
  voiceCopy: {
    flex: 1,
    gap: 3,
  },
  voiceTitle: {
    fontFamily: fonts.display,
    fontSize: 23,
    lineHeight: 30,
    color: colors.white,
  },
  voiceTitleBig: {
    fontSize: 26,
    lineHeight: 34,
  },
  voiceSub: {
    fontFamily: fonts.ui,
    fontSize: 14,
    lineHeight: 20,
    color: "rgba(255,255,255,0.88)",
  },
  twoCol: {
    flexDirection: "row",
    gap: 12,
  },
  squareCard: {
    flex: 1,
    padding: 16,
    gap: 16,
    justifyContent: "space-between",
    minHeight: 150,
  },
  squareCardGreen: {
    flex: 1,
    backgroundColor: colors.primaryGreen,
    borderRadius: layout.cardRadius,
    borderBottomWidth: 4,
    borderBottomColor: colors.primaryGreenDark,
    padding: 16,
    gap: 16,
    justifyContent: "space-between",
    minHeight: 150,
  },
  sqIconBox: {
    width: 48,
    height: 48,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  sqIconRed: {
    backgroundColor: colors.accentWash,
  },
  sqIconTextRed: {
    fontFamily: fonts.display,
    fontSize: 22,
    color: colors.accent,
  },
  sqIconGreenInner: {
    width: 48,
    height: 48,
    borderRadius: 8,
    backgroundColor: "rgba(255,255,255,0.16)",
    alignItems: "center",
    justifyContent: "center",
  },
  sqIconTextWhite: {
    fontFamily: fonts.display,
    fontSize: 22,
    color: colors.white,
  },
  sqCopy: {
    gap: 3,
  },
  sqTitle: {
    fontFamily: fonts.display,
    fontSize: 20,
    lineHeight: 27,
    color: colors.body,
  },
  sqSub: {
    fontFamily: fonts.ui,
    fontSize: 14,
    lineHeight: 20,
    color: colors.muted,
  },
  sqTitleWhite: {
    fontFamily: fonts.display,
    fontSize: 20,
    lineHeight: 27,
    color: colors.white,
  },
  sqSubWhite: {
    fontFamily: fonts.ui,
    fontSize: 14,
    lineHeight: 20,
    color: "rgba(255,255,255,0.85)",
  },
  rowCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    paddingVertical: 16,
    paddingHorizontal: 16,
  },
  rowIconBox: {
    width: 46,
    height: 46,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  rowIconGreen: {
    backgroundColor: colors.greenWash,
  },
  rowIconGreenText: {
    fontFamily: fonts.display,
    fontSize: 21,
    color: colors.primaryGreen,
  },
  rowIconRed: {
    backgroundColor: colors.accentWash,
  },
  rowIconRedText: {
    fontFamily: fonts.display,
    fontSize: 21,
    color: colors.accent,
  },
  rowCopy: {
    flex: 1,
    gap: 2,
  },
  rowTitle: {
    fontFamily: fonts.display,
    fontSize: 19,
    lineHeight: 26,
    color: colors.body,
  },
  rowSub: {
    fontFamily: fonts.ui,
    fontSize: 14,
    lineHeight: 20,
    color: colors.muted,
  },
  rowChevron: {
    fontFamily: fonts.ui,
    fontSize: 26,
    color: colors.muted,
  },
});
