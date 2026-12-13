import React, { useState } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";

import { api } from "../api";
import type { ScreenProps } from "../navigation";
import { colors, fonts, layout } from "../theme";
import { Btn, Card, Header, TabBar } from "../ui";

export default function FamilyCareSummaryScreen({
  nav,
  session,
  settings,
}: ScreenProps) {
  const [paid, setPaid] = useState(false);

  const payForElder = async () => {
    await api.createPayment({
      token: session.token || "u1",
      consultFee: 200,
      medicineFee: 120,
      rideFee: 70,
      method: "card",
    });
    setPaid(true);
  };

  return (
    <View style={styles.page}>
      <Header
        tone="green"
        badge="家人版 · 報告"
        title="診後陪診報告"
        subtitle="由李姑娘同診所整理，方便家人跟進容姨健康。"
        glyph="報"
        onBack={nav.canGoBack ? () => nav.back() : undefined}
        big={settings.bigText}
      />

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <Card style={styles.card}>
          <Text style={styles.kicker}>最新診斷</Text>
          <Text style={styles.title}>診斷：膝關節勞損</Text>
          <Text style={styles.meta}>陳惠貞醫師・10 月 8 日</Text>
          <Text style={styles.body}>
            已配 5 日中藥，李姑娘已分好早晚份量。醫師叮囑少上樓梯、每日暖敷膝蓋 15 分鐘，一星期後覆診。
          </Text>
        </Card>

        <Card style={styles.card}>
          <Text style={styles.kicker}>今日費用明細（代付）</Text>
          <View style={styles.feeRow}>
            <Text style={styles.feeLabel}>診金＋針灸</Text>
            <Text style={styles.feeVal}>$200</Text>
          </View>
          <View style={styles.feeRow}>
            <Text style={styles.feeLabel}>5 日中藥</Text>
            <Text style={styles.feeVal}>$120</Text>
          </View>
          <View style={styles.feeRow}>
            <Text style={styles.feeLabel}>無障礙車來回</Text>
            <Text style={styles.feeVal}>$70</Text>
          </View>
          <View style={[styles.feeRow, styles.totalRow]}>
            <Text style={styles.totalLabel}>合共</Text>
            <Text style={styles.totalVal}>$390</Text>
          </View>
        </Card>

        {paid ? (
          <Card style={styles.paidCard}>
            <Text style={styles.paidText}>
              ✓ 已代容姨完成付款（$390），收據已自動歸檔至覆診紀錄。
            </Text>
          </Card>
        ) : (
          <Btn
            label="幫容姨一鍵代付 $390"
            icon="$"
            onPress={payForElder}
          />
        )}

        <Btn
          label="打俾李姑娘了解詳情"
          icon="☏"
          variant="green"
          onPress={() =>
            nav.go("CallLive", {
              name: "陪診員・李姑娘",
              role: "診後陪診報告查詢",
            })
          }
        />
      </ScrollView>

      <TabBar active="fReport" onNavigate={nav.tab} mode="family" />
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
  card: {
    gap: 8,
  },
  kicker: {
    fontFamily: fonts.uiBold,
    fontSize: 14,
    color: colors.primaryGreen,
  },
  title: {
    fontFamily: fonts.display,
    fontSize: 22,
    color: colors.body,
  },
  meta: {
    fontFamily: fonts.uiMedium,
    fontSize: 15,
    color: colors.muted,
  },
  body: {
    fontFamily: fonts.ui,
    fontSize: 16,
    lineHeight: 25,
    color: colors.body,
  },
  feeRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 4,
  },
  feeLabel: {
    fontFamily: fonts.ui,
    fontSize: 16,
    color: colors.muted,
  },
  feeVal: {
    fontFamily: fonts.uiMedium,
    fontSize: 16,
    color: colors.body,
  },
  totalRow: {
    borderTopWidth: 1,
    borderTopColor: colors.line,
    marginTop: 6,
    paddingTop: 10,
  },
  totalLabel: {
    fontFamily: fonts.uiBold,
    fontSize: 18,
    color: colors.body,
  },
  totalVal: {
    fontFamily: fonts.uiBold,
    fontSize: 24,
    color: colors.accent,
  },
  paidCard: {
    backgroundColor: colors.greenWash,
    borderColor: colors.primaryGreen,
  },
  paidText: {
    fontFamily: fonts.uiBold,
    fontSize: 16,
    lineHeight: 24,
    color: colors.primaryGreenDark,
  },
});
