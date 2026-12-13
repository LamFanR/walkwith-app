import React, { useState } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";

import { api } from "../api";
import type { ScreenProps } from "../navigation";
import { colors, fonts, layout } from "../theme";
import { Btn, Card, Header, TabBar } from "../ui";

const stuckOptions = [
  { key: "搵唔到醫師", glyph: "⌕", desc: "唔知邊位醫師啱睇，或者唔識篩選無樓梯" },
  { key: "叫唔到車", glyph: "🚗", desc: "唔識揀無障礙車時間，或者等唔到車" },
  { key: "唔識俾錢", glyph: "$", desc: "唔確定用八達通、現金定長者醫療券" },
  { key: "睇唔明記錄", glyph: "▤", desc: "想阿女幫手睇醫囑、食藥份量同覆診期" },
];

export default function HelpStuckScreen({
  nav,
  session,
  settings,
}: ScreenProps) {
  const [selectedStep, setSelectedStep] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  const sendHelp = async (step: string) => {
    setSelectedStep(step);
    await api.help({
      token: session.token || "u1",
      step,
      contact: "阿女・陳美玲",
      message: `容姨喺「${step}」卡住咗，需要阿女遙距幫手。`,
    });
    setSent(true);
  };

  return (
    <View style={styles.page}>
      <Header
        title={sent ? "已通知阿女！" : "邊一步卡住"}
        subtitle={
          sent
            ? "阿女・陳美玲已經收到你嘅畫面同求助，佢可以即刻遙距接手。"
            : "撳落去就有人幫。"
        }
        glyph="求"
        onBack={() => nav.back()}
        big={settings.bigText}
      />

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {!sent ? (
          stuckOptions.map((opt) => (
            <Card
              key={opt.key}
              style={styles.optionCard}
              onPress={() => sendHelp(opt.key)}
            >
              <View style={styles.glyphWrap}>
                <Text style={styles.glyph}>{opt.glyph}</Text>
              </View>
              <View style={styles.optCopy}>
                <Text style={styles.optTitle}>{opt.key}</Text>
                <Text style={styles.optDesc}>{opt.desc}</Text>
              </View>
              <Text style={styles.chevron}>›</Text>
            </Card>
          ))
        ) : (
          <>
            <Card style={styles.sentCard}>
              <Text style={styles.sentKicker}>已發送 WhatsApp & 家人版通知</Text>
              <Text style={styles.sentTitle}>求助項目：{selectedStep}</Text>
              <Text style={styles.sentBody}>
                聯絡人：阿女・陳美玲{"\n"}
                你可以原地等佢幫手代約，或者直接打電話俾佢。
              </Text>
            </Card>

            <Btn
              label="直接打俾阿女・陳美玲"
              icon="☏"
              variant="green"
              onPress={() =>
                nav.go("CallLive", {
                  name: "阿女・陳美玲",
                  role: "主要家人聯絡人・免提通話",
                })
              }
            />

            <Btn
              label="切換去家人版睇「求助通知」"
              icon="家"
              variant="secondary"
              onPress={() => nav.reset("FamilyHelpInbox")}
            />

            <Btn
              label="返回首頁"
              icon="⌂"
              variant="ghost"
              onPress={() => nav.reset("Home")}
            />
          </>
        )}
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
  optionCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    paddingVertical: 20,
    paddingHorizontal: 18,
  },
  glyphWrap: {
    width: 44,
    height: 44,
    borderRadius: 8,
    backgroundColor: colors.paperDeep,
    alignItems: "center",
    justifyContent: "center",
  },
  glyph: {
    fontSize: 22,
    color: colors.body,
  },
  optCopy: {
    flex: 1,
    gap: 2,
  },
  optTitle: {
    fontFamily: fonts.display,
    fontSize: 22,
    lineHeight: 28,
    color: colors.body,
  },
  optDesc: {
    fontFamily: fonts.ui,
    fontSize: 14,
    lineHeight: 20,
    color: colors.muted,
  },
  chevron: {
    fontSize: 24,
    color: colors.muted,
  },
  sentCard: {
    backgroundColor: colors.greenWash,
    borderColor: colors.primaryGreen,
    gap: 8,
  },
  sentKicker: {
    fontFamily: fonts.uiBold,
    fontSize: 14,
    color: colors.primaryGreen,
  },
  sentTitle: {
    fontFamily: fonts.display,
    fontSize: 22,
    color: colors.body,
  },
  sentBody: {
    fontFamily: fonts.ui,
    fontSize: 16,
    lineHeight: 24,
    color: colors.body,
  },
});
