import React from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

import type { ScreenProps } from "../navigation";
import { colors, fonts, layout } from "../theme";
import { Card, Header, TabBar } from "../ui";

const contacts = [
  {
    name: "阿女・陳美玲",
    desc: "主要家人聯絡人・優先接聽",
    phone: "9888 2211",
    glyph: "女",
    iconTone: "red" as const,
    btnLabel: "即刻打",
    urgent: false,
  },
  {
    name: "陪診員・李姑娘",
    desc: "今日負責陪睇症・懂廣東話",
    phone: "6123 8899",
    glyph: "陪",
    iconTone: "green" as const,
    btnLabel: "即刻打",
    urgent: false,
  },
  {
    name: "陳惠貞醫師診所",
    desc: "2718 3022（一至六 9–19）",
    phone: "2718 3022",
    glyph: "醫",
    iconTone: "warm" as const,
    btnLabel: "即刻打",
    urgent: false,
  },
  {
    name: "24 小時長者熱線",
    desc: "真人廣東話客服・隨時幫你",
    phone: "182 182",
    glyph: "護",
    iconTone: "green" as const,
    btnLabel: "求助",
    urgent: true,
  },
];

export default function CallHubScreen({ nav, settings }: ScreenProps) {
  return (
    <View style={styles.page}>
      <Header
        tone="green"
        badge="常駐快速致電"
        badgeTone="red"
        title="一鍵打電話"
        subtitle="唔使記電話號碼，撳綠色掣即刻撥號，自動開擴音。"
        glyph="電"
        onBack={nav.canGoBack ? () => nav.back() : undefined}
        big={settings.bigText}
      />

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {contacts.map((c) => (
          <Card key={c.name} style={styles.card}>
            <View
              style={[
                styles.iconBox,
                c.iconTone === "red"
                  ? styles.bgRed
                  : c.iconTone === "green"
                    ? styles.bgGreen
                    : styles.bgWarm,
              ]}
            >
              <Text
                style={[
                  styles.iconText,
                  c.iconTone === "red"
                    ? styles.textRed
                    : c.iconTone === "green"
                      ? styles.textGreen
                      : styles.textInk,
                ]}
              >
                {c.glyph}
              </Text>
            </View>

            <View style={styles.copy}>
              <Text style={styles.name}>{c.name}</Text>
              <Text style={styles.desc}>{c.desc}</Text>
            </View>

            <Pressable
              accessibilityRole="button"
              onPress={() =>
                nav.go("CallLive", {
                  name: c.name,
                  role: c.desc,
                  phone: c.phone,
                })
              }
              style={({ pressed }) => [
                styles.callBtn,
                c.urgent ? styles.callBtnUrgent : null,
                pressed ? styles.pressed : null,
              ]}
            >
              <Text style={styles.callBtnText}>{c.btnLabel}</Text>
            </Pressable>
          </Card>
        ))}

        <Text style={styles.footHint}>
          提示：無論喺邊一頁，撳底部「打電話」掣都可以一鍵搵到人幫你。
        </Text>
      </ScrollView>

      <TabBar active="call" onNavigate={nav.tab} mode="elder" />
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
  bgRed: { backgroundColor: colors.accentWash },
  bgGreen: { backgroundColor: colors.greenWash },
  bgWarm: { backgroundColor: colors.paperDeep },
  iconText: { fontFamily: fonts.display, fontSize: 20 },
  textRed: { color: colors.accent },
  textGreen: { color: colors.primaryGreen },
  textInk: { color: colors.body },
  copy: {
    flex: 1,
    gap: 2,
  },
  name: {
    fontFamily: fonts.display,
    fontSize: 18,
    lineHeight: 24,
    color: colors.body,
  },
  desc: {
    fontFamily: fonts.ui,
    fontSize: 13,
    lineHeight: 19,
    color: colors.muted,
  },
  callBtn: {
    backgroundColor: colors.primaryGreen,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 6,
  },
  callBtnUrgent: {
    backgroundColor: colors.accent,
  },
  callBtnText: {
    fontFamily: fonts.uiBold,
    fontSize: 15,
    color: colors.white,
  },
  pressed: {
    opacity: 0.85,
  },
  footHint: {
    fontFamily: fonts.uiBold,
    fontSize: 14,
    lineHeight: 21,
    color: colors.body,
    textAlign: "center",
    marginTop: 6,
  },
});
