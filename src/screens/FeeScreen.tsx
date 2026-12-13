import React, { useState } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";

import type { PaymentMethod } from "../api";
import { formatMoney, PAYMENT_METHODS } from "../format";
import type { ScreenProps } from "../navigation";
import { colors, fonts } from "../theme";
import {
  Btn,
  Card,
  Chip,
  Header,
  SectionTitle,
} from "../ui";

type Params = {
  bookingId?: number;
  practitionerId?: number;
  consultFee?: number;
  medicineFee?: number;
  rideFee?: number;
  practitionerName?: string;
};

export default function FeeScreen({ nav, params, settings }: ScreenProps) {
  const route = params as Params;
  const consultFee = Number(route.consultFee ?? 200);
  const medicineFee = Number(route.medicineFee ?? 120);
  const rideFee = Number(route.rideFee ?? 70);
  const [method, setMethod] = useState<PaymentMethod>("octopus");
  const total = consultFee + medicineFee + rideFee;

  const items = [
    { label: "診金", note: route.practitionerName ?? "中醫診症", value: consultFee },
    { label: "藥費", note: "5 日中藥", value: medicineFee },
    { label: "接載車費", note: "復康車・單程", value: rideFee },
  ];

  const goPay = () => {
    nav.go("Pay", {
      bookingId: route.bookingId,
      consultFee,
      medicineFee,
      rideFee,
      method,
      practitionerName: route.practitionerName,
    });
  };

  return (
    <View style={styles.page}>
      <Header
        title="收費"
        subtitle="一目了然，無隱藏收費。"
        glyph="費"
        onBack={() => nav.back()}
        big={settings.bigText}
      />

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <Card style={styles.billCard}>
          {items.map((item, index) => (
            <View
              key={item.label}
              style={[styles.line, index < items.length - 1 ? styles.lineDivider : null]}
            >
              <View style={styles.lineCopy}>
                <Text style={styles.lineLabel}>{item.label}</Text>
                <Text style={styles.lineNote}>{item.note}</Text>
              </View>
              <Text style={styles.lineValue}>{formatMoney(item.value)}</Text>
            </View>
          ))}

          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>合計</Text>
            <Text style={styles.totalValue}>{formatMoney(total)}</Text>
          </View>
        </Card>

        <SectionTitle>付款方式</SectionTitle>
        <View style={styles.chips}>
          {PAYMENT_METHODS.map((item) => (
            <Chip
              key={item.key}
              label={item.label}
              icon={item.icon}
              active={method === item.key}
              onPress={() => setMethod(item.key)}
            />
          ))}
        </View>

        <Card style={styles.noteCard}>
          <Text style={styles.noteTitle}>價錢係點計？</Text>
          <Text style={styles.noteText}>
            診金由醫師提供，藥費按處方日數計算，車費係復康車單程收費。呢個總數同醫師
            App 顯示嘅一樣，唔會再加其他費用。
          </Text>
        </Card>

        <Btn
          label={`去付款・${formatMoney(total)}`}
          icon="嘟"
          onPress={goPay}
        />
        <Text style={styles.footnote}>
          下一步可以揀八達通、現金或者信用卡，付款後會有電子收據。
        </Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: colors.paper,
  },
  content: {
    padding: 20,
    paddingBottom: 36,
    gap: 14,
  },
  billCard: {
    padding: 0,
    overflow: "hidden",
  },
  line: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 18,
    gap: 12,
  },
  lineDivider: {
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.line,
  },
  lineCopy: {
    flex: 1,
    gap: 2,
  },
  lineLabel: {
    fontFamily: fonts.uiBold,
    fontSize: 18,
    lineHeight: 26,
    color: colors.body,
  },
  lineNote: {
    fontFamily: fonts.ui,
    fontSize: 16,
    lineHeight: 23,
    color: colors.muted,
  },
  lineValue: {
    fontFamily: fonts.uiBold,
    fontSize: 21,
    lineHeight: 28,
    color: colors.body,
  },
  totalRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: colors.ink,
    paddingHorizontal: 18,
    paddingVertical: 16,
  },
  totalLabel: {
    fontFamily: fonts.display,
    fontSize: 23,
    lineHeight: 30,
    color: colors.paper,
  },
  totalValue: {
    fontFamily: fonts.display,
    fontSize: 30,
    lineHeight: 38,
    color: colors.paper,
  },
  chips: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  noteCard: {
    backgroundColor: colors.wash,
    borderStyle: "dashed",
    gap: 5,
  },
  noteTitle: {
    fontFamily: fonts.uiBold,
    fontSize: 16,
    lineHeight: 22,
    color: colors.accent,
  },
  noteText: {
    fontFamily: fonts.ui,
    fontSize: 16,
    lineHeight: 25,
    color: colors.muted,
  },
  footnote: {
    fontFamily: fonts.ui,
    fontSize: 16,
    lineHeight: 24,
    color: colors.muted,
    textAlign: "center",
  },
});
