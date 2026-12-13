import React, { useEffect, useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

import { api } from "../api";
import type { ScreenProps } from "../navigation";
import { colors, fonts, layout } from "../theme";
import { Btn, Card, Header, TabBar } from "../ui";

export default function FamilyHomeScreen({ nav, settings }: ScreenProps) {
  const [urgentCount, setUrgentCount] = useState(1);

  useEffect(() => {
    api
      .helpAlerts()
      .then((list) => setUrgentCount(list.filter((a) => !a.resolved).length))
      .catch(() => {});
  }, []);

  return (
    <View style={styles.page}>
      <Header
        tone="green"
        badge="家人版 · 照顧者"
        title="照顧容姨"
        subtitle="今日 2:30 預約咗陳惠貞醫師・李姑娘陪診中。"
        glyph="家"
        big={settings.bigText}
      />

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Live Tracking Card */}
        <Card
          style={styles.card}
          onPress={() => nav.go("FamilyLiveTrack")}
        >
          <View style={[styles.iconBox, styles.bgGreen]}>
            <Text style={styles.textGreen}>蹤</Text>
          </View>
          <View style={styles.copy}>
            <Text style={styles.title}>實時：診所候診中</Text>
            <Text style={styles.sub}>
              14:15 李姑娘已安全陪容姨到達診所{"\n"}撳落去睇實時時間線同位置
            </Text>
          </View>
          <Pressable
            onPress={() => nav.go("FamilyLiveTrack")}
            style={styles.greenPill}
          >
            <Text style={styles.pillText}>追蹤</Text>
          </Pressable>
        </Card>

        {/* One-stop Remote Book */}
        <Card
          style={styles.card}
          onPress={() => nav.go("FamilyRemoteBook")}
        >
          <View style={[styles.iconBox, styles.bgRed]}>
            <Text style={styles.textRed}>約</Text>
          </View>
          <View style={styles.copy}>
            <Text style={styles.title}>一站式幫容姨預約</Text>
            <Text style={styles.sub}>同時約好中醫、無障礙車同陪診員</Text>
          </View>
          <Text style={styles.chevron}>›</Text>
        </Card>

        {/* Pay & Care Report */}
        <Card
          style={styles.card}
          onPress={() => nav.go("FamilyCareSummary")}
        >
          <View style={[styles.iconBox, styles.bgWarm]}>
            <Text style={styles.textInk}>報</Text>
          </View>
          <View style={styles.copy}>
            <Text style={styles.title}>幫容姨俾錢及報告</Text>
            <Text style={styles.sub}>代付診金藥費・睇陪診員醫囑</Text>
          </View>
          <Text style={styles.chevron}>›</Text>
        </Card>

        {/* Urgent Help Inbox */}
        <Card
          style={styles.card}
          onPress={() => nav.go("FamilyHelpInbox")}
        >
          <View style={[styles.iconBox, styles.bgRed]}>
            <Text style={styles.textRed}>助</Text>
          </View>
          <View style={styles.copy}>
            <Text style={styles.title}>容姨求助通知</Text>
            <Text style={styles.sub}>
              {urgentCount > 0
                ? "容姨喺「叫唔到車」卡住咗"
                : "所有求助已處理完畢"}
            </Text>
          </View>
          {urgentCount > 0 ? (
            <View style={styles.redPill}>
              <Text style={styles.pillText}>{urgentCount} 緊急</Text>
            </View>
          ) : (
            <Text style={styles.chevron}>›</Text>
          )}
        </Card>

        <Btn
          label="切換回長者版（容姨）"
          icon="長"
          variant="secondary"
          onPress={() => nav.reset("Home")}
        />
      </ScrollView>

      <TabBar active="fHome" onNavigate={nav.tab} mode="family" />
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
    gap: 12,
  },
  card: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    padding: 16,
  },
  iconBox: {
    width: 46,
    height: 46,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  bgGreen: { backgroundColor: colors.greenWash },
  bgRed: { backgroundColor: colors.accentWash },
  bgWarm: { backgroundColor: colors.paperDeep },
  textGreen: { fontFamily: fonts.display, fontSize: 20, color: colors.primaryGreen },
  textRed: { fontFamily: fonts.display, fontSize: 20, color: colors.accent },
  textInk: { fontFamily: fonts.display, fontSize: 20, color: colors.body },
  copy: {
    flex: 1,
    gap: 2,
  },
  title: {
    fontFamily: fonts.display,
    fontSize: 18,
    lineHeight: 24,
    color: colors.body,
  },
  sub: {
    fontFamily: fonts.ui,
    fontSize: 13,
    lineHeight: 19,
    color: colors.muted,
  },
  chevron: {
    fontSize: 24,
    color: colors.muted,
  },
  greenPill: {
    backgroundColor: colors.primaryGreen,
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: 6,
  },
  redPill: {
    backgroundColor: colors.accent,
    paddingHorizontal: 12,
    paddingVertical: 9,
    borderRadius: 6,
  },
  pillText: {
    fontFamily: fonts.uiBold,
    fontSize: 14,
    color: colors.white,
  },
});
