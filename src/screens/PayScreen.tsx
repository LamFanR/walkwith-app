import React, { useState } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";

import { api, messageOf, type Payment, type PaymentMethod } from "../api";
import {
  formatDateTime,
  formatMoney,
  methodLabel,
} from "../format";
import type { ScreenProps } from "../navigation";
import { colors, fonts } from "../theme";
import {
  Btn,
  Card,
  Chip,
  ErrorNote,
  Header,
  SectionTitle,
} from "../ui";

type Params = {
  bookingId?: number;
  consultFee?: number;
  medicineFee?: number;
  rideFee?: number;
  method?: PaymentMethod;
  practitionerName?: string;
};

const methods: PaymentMethod[] = ["octopus", "cash", "card"];

export default function PayScreen({
  nav,
  params,
  session,
  settings,
}: ScreenProps) {
  const route = params as Params;
  const consultFee = Number(route.consultFee ?? 200);
  const medicineFee = Number(route.medicineFee ?? 120);
  const rideFee = Number(route.rideFee ?? 70);
  const total = consultFee + medicineFee + rideFee;
  const [method, setMethod] = useState<PaymentMethod>(route.method ?? "octopus");
  const [receipt, setReceipt] = useState<Payment | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const pay = async () => {
    if (!session.token) {
      setError("請先登入，先可以付款。");
      return;
    }
    setLoading(true);
    setError("");
    try {
      const paid = await api.createPayment({
        token: session.token,
        bookingId: route.bookingId,
        consultFee,
        medicineFee,
        rideFee,
        method,
      });
      setReceipt(paid);
    } catch (err) {
      setError(messageOf(err, "付款失敗，請再試一次。"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.page}>
      <Header
        title={receipt ? "付款成功" : "付款"}
        subtitle={
          receipt
            ? "收據已經準備好，可以俾家人睇。"
            : `${route.practitionerName ?? "中醫診症"}・${formatMoney(total)}`
        }
        glyph="付"
        onBack={() => nav.back()}
        big={settings.bigText}
      />

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {error ? <ErrorNote message={error} /> : null}

        {!receipt ? (
          <>
            <Card style={styles.amountCard}>
              <Text style={styles.amountLabel}>應付總額</Text>
              <Text style={styles.amount}>{formatMoney(total)}</Text>
              <View style={styles.breakdown}>
                <Text style={styles.breakdownText}>
                  診金 {formatMoney(consultFee)}・藥費{" "}
                  {formatMoney(medicineFee)}・車費 {formatMoney(rideFee)}
                </Text>
              </View>
            </Card>

            <SectionTitle>揀付款方式</SectionTitle>
            <View style={styles.chips}>
              {methods.map((item) => (
                <Chip
                  key={item}
                  label={methodLabel(item)}
                  active={method === item}
                  onPress={() => setMethod(item)}
                />
              ))}
            </View>

            <Card style={styles.hintCard}>
              <Text style={styles.hintTitle}>
                {method === "octopus"
                  ? "八達通"
                  : method === "cash"
                    ? "現金"
                    : "信用卡"}
              </Text>
              <Text style={styles.hintBody}>
                {method === "octopus"
                  ? "將八達通拍落電話背面，或者由家人代拍。示範模式會直接確認付款。"
                  : method === "cash"
                    ? "你可以到診所櫃檯俾現金。撳下面確認之後，我哋會記錄低收據。"
                    : "支援 Visa／Mastercard。示範模式唔會真正扣款，只會出電子收據。"}
              </Text>
            </Card>

            <Btn
              label={`確認付款・${formatMoney(total)}`}
              icon="✓"
              loading={loading}
              onPress={pay}
              disabled={!session.token}
            />
            {!session.token ? (
              <Btn
                label="去登入"
                icon="登"
                variant="ghost"
                onPress={() => nav.go("LoginPhone")}
              />
            ) : null}
            <Text style={styles.footnote}>
              付款後會即時發出收據，紀錄會保存喺「我的」。
            </Text>
          </>
        ) : (
          <>
            <Card style={styles.receiptCard}>
              <View style={styles.stamp}>
                <Text style={styles.stampText}>已付款</Text>
              </View>
              <Text style={styles.receiptKicker}>WALKWITH・電子收據</Text>
              <Text style={styles.receiptNo}>{receipt.receipt_no}</Text>
              <Text style={styles.receiptTotal}>
                {formatMoney(receipt.total)}
              </Text>

              <View style={styles.receiptDivider} />

              <View style={styles.receiptRow}>
                <Text style={styles.receiptLabel}>付款方式</Text>
                <Text style={styles.receiptValue}>
                  {methodLabel(receipt.method)}
                </Text>
              </View>
              <View style={styles.receiptRow}>
                <Text style={styles.receiptLabel}>付款時間</Text>
                <Text style={styles.receiptValue}>
                  {formatDateTime(receipt.paid_at)}
                </Text>
              </View>
              <View style={styles.receiptRow}>
                <Text style={styles.receiptLabel}>診金</Text>
                <Text style={styles.receiptValue}>
                  {formatMoney(receipt.consult_fee)}
                </Text>
              </View>
              <View style={styles.receiptRow}>
                <Text style={styles.receiptLabel}>藥費</Text>
                <Text style={styles.receiptValue}>
                  {formatMoney(receipt.medicine_fee)}
                </Text>
              </View>
              <View style={styles.receiptRow}>
                <Text style={styles.receiptLabel}>車費</Text>
                <Text style={styles.receiptValue}>
                  {formatMoney(receipt.ride_fee)}
                </Text>
              </View>

              <View style={styles.receiptDivider} />
              <Text style={styles.receiptFoot}>
                多謝你使用同行。收據已保存，家人可以喺「我的」幫你睇。
              </Text>
            </Card>

            <Btn
              label="睇覆診紀錄"
              icon="紀"
              variant="secondary"
              onPress={() => nav.go("Record")}
            />
            <Btn
              label="完成，返首頁"
              icon="首"
              onPress={() => nav.tab("home")}
            />
          </>
        )}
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
  amountCard: {
    alignItems: "center",
    gap: 4,
    paddingVertical: 26,
  },
  amountLabel: {
    fontFamily: fonts.uiMedium,
    fontSize: 16,
    lineHeight: 22,
    color: colors.muted,
    letterSpacing: 1,
  },
  amount: {
    fontFamily: fonts.display,
    fontSize: 50,
    lineHeight: 62,
    color: colors.accent,
  },
  breakdown: {
    backgroundColor: colors.wash,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  breakdownText: {
    fontFamily: fonts.ui,
    fontSize: 16,
    lineHeight: 23,
    color: colors.muted,
    textAlign: "center",
  },
  chips: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  hintCard: {
    backgroundColor: colors.sage,
    borderColor: colors.sageDark,
    gap: 5,
  },
  hintTitle: {
    fontFamily: fonts.uiBold,
    fontSize: 17,
    lineHeight: 24,
    color: colors.ink,
  },
  hintBody: {
    fontFamily: fonts.ui,
    fontSize: 16,
    lineHeight: 25,
    color: colors.ink,
  },
  footnote: {
    fontFamily: fonts.ui,
    fontSize: 16,
    lineHeight: 24,
    color: colors.muted,
    textAlign: "center",
  },
  receiptCard: {
    gap: 6,
    paddingTop: 26,
  },
  stamp: {
    position: "absolute",
    right: 18,
    top: 18,
    borderWidth: 2,
    borderColor: colors.accent,
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 4,
    transform: [{ rotate: "-8deg" }],
  },
  stampText: {
    fontFamily: fonts.uiBold,
    fontSize: 16,
    lineHeight: 22,
    color: colors.accent,
    letterSpacing: 1,
  },
  receiptKicker: {
    fontFamily: fonts.uiBold,
    fontSize: 16,
    lineHeight: 22,
    letterSpacing: 2,
    color: colors.muted,
  },
  receiptNo: {
    fontFamily: fonts.uiBold,
    fontSize: 20,
    lineHeight: 28,
    color: colors.body,
    letterSpacing: 1,
  },
  receiptTotal: {
    fontFamily: fonts.display,
    fontSize: 40,
    lineHeight: 50,
    color: colors.accent,
    marginTop: 6,
  },
  receiptDivider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: colors.lineStrong,
    marginVertical: 12,
  },
  receiptRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 4,
    gap: 12,
  },
  receiptLabel: {
    fontFamily: fonts.ui,
    fontSize: 16,
    lineHeight: 24,
    color: colors.muted,
  },
  receiptValue: {
    fontFamily: fonts.uiMedium,
    fontSize: 17,
    lineHeight: 24,
    color: colors.body,
    textAlign: "right",
  },
  receiptFoot: {
    fontFamily: fonts.ui,
    fontSize: 16,
    lineHeight: 25,
    color: colors.muted,
  },
});
