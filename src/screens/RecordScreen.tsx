import React, { useEffect, useState } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";

import { api, messageOf, type Visit } from "../api";
import { formatDateZh, formatMoney } from "../format";
import type { ScreenProps } from "../navigation";
import { colors, fonts } from "../theme";
import {
  Btn,
  Card,
  EmptyNote,
  ErrorNote,
  Header,
  SectionTitle,
  TabBar,
} from "../ui";

export default function RecordScreen({
  nav,
  session,
  settings,
}: ScreenProps) {
  const [visits, setVisits] = useState<Visit[] | null>(null);
  const [error, setError] = useState("");

  const load = () => {
    if (!session.token) {
      setVisits([]);
      return;
    }
    setError("");
    setVisits(null);
    api
      .visits(session.token)
      .then(setVisits)
      .catch((err) => setError(messageOf(err)));
  };

  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(load, [session.token]);

  const total = (visits ?? []).reduce(
    (sum, visit) =>
      sum + Number(visit.consult_fee || 0) + Number(visit.medicine_fee || 0),
    0
  );

  return (
    <View style={styles.page}>
      <Header
        title="我嘅覆診紀錄"
        subtitle="診斷、醫師講嘅說話同收費，全部喺呢度。"
        glyph="紀"
        onBack={() => nav.back()}
        big={settings.bigText}
      />

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {!session.token ? (
          <Card style={styles.loginCard}>
            <Text style={styles.loginTitle}>登入先睇到紀錄</Text>
            <Text style={styles.loginBody}>
              我哋會用你嘅電話號碼搵返之前嘅覆診同收據。
            </Text>
            <Btn
              label="去登入"
              icon="登"
              onPress={() => nav.go("LoginPhone")}
            />
          </Card>
        ) : null}

        {error ? <ErrorNote message={error} /> : null}
        {error ? (
          <Btn label="再試一次" icon="↻" variant="ghost" onPress={load} />
        ) : null}

        {!visits && !error && session.token ? (
          <Text style={styles.loading}>載入緊你嘅紀錄…</Text>
        ) : null}

        {visits && visits.length > 0 ? (
          <>
            <Card style={styles.summary}>
              <View style={styles.summaryCell}>
                <Text style={styles.summaryValue}>{visits.length}</Text>
                <Text style={styles.summaryLabel}>次覆診</Text>
              </View>
              <View style={styles.summaryDivider} />
              <View style={styles.summaryCell}>
                <Text style={styles.summaryValue}>{formatMoney(total)}</Text>
                <Text style={styles.summaryLabel}>累計診金藥費</Text>
              </View>
            </Card>

            <SectionTitle>最近紀錄</SectionTitle>
            {visits.map((visit) => (
              <Card key={visit.id} style={styles.visitCard}>
                <View style={styles.visitTop}>
                  <View style={styles.dateBox}>
                    <Text style={styles.dateText}>
                      {formatDateZh(visit.date)}
                    </Text>
                  </View>
                  <Text style={styles.doctor}>
                    {visit.practitioner_name ?? "醫師"}
                  </Text>
                </View>

                <Text style={styles.diagnosisLabel}>診斷</Text>
                <Text style={styles.diagnosis}>{visit.diagnosis}</Text>

                <View style={styles.feeRow}>
                  <Text style={styles.feeLabel}>診金</Text>
                  <Text style={styles.feeValue}>
                    {formatMoney(visit.consult_fee)}
                  </Text>
                  <Text style={styles.feeLabel}>藥費</Text>
                  <Text style={styles.feeValue}>
                    {formatMoney(visit.medicine_fee)}
                  </Text>
                </View>

                {visit.advice ? (
                  <View style={styles.adviceBox}>
                    <Text style={styles.adviceLabel}>醫師講</Text>
                    <Text style={styles.advice}>{visit.advice}</Text>
                  </View>
                ) : null}

                <Btn
                  label="睇收費／再付款"
                  icon="費"
                  variant="ghost"
                  onPress={() =>
                    nav.go("Fee", {
                      practitionerId: visit.practitioner_id,
                      consultFee: Number(visit.consult_fee || 0),
                      medicineFee: Number(visit.medicine_fee || 0),
                      rideFee: 70,
                      practitionerName: visit.practitioner_name ?? undefined,
                    })
                  }
                />
              </Card>
            ))}
          </>
        ) : null}

        {visits && visits.length === 0 && session.token && !error ? (
          <EmptyNote
            icon="紀"
            title="仲未有覆診紀錄"
            message="第一次睇完醫師之後，紀錄就會出現喺呢度。"
          />
        ) : null}

        <Text style={styles.footer}>
          紀錄只會俾你同你批准嘅家人睇到。
        </Text>
      </ScrollView>

      <TabBar active="me" onNavigate={nav.tab} />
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
    paddingBottom: 28,
    gap: 14,
  },
  loginCard: {
    gap: 12,
  },
  loginTitle: {
    fontFamily: fonts.display,
    fontSize: 26,
    lineHeight: 34,
    color: colors.body,
  },
  loginBody: {
    fontFamily: fonts.ui,
    fontSize: 17,
    lineHeight: 26,
    color: colors.muted,
  },
  loading: {
    fontFamily: fonts.ui,
    fontSize: 17,
    lineHeight: 25,
    color: colors.muted,
    textAlign: "center",
    paddingVertical: 30,
  },
  summary: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.ink,
    borderColor: colors.ink,
  },
  summaryCell: {
    flex: 1,
    alignItems: "center",
    gap: 3,
  },
  summaryValue: {
    fontFamily: fonts.display,
    fontSize: 30,
    lineHeight: 38,
    color: colors.paper,
  },
  summaryLabel: {
    fontFamily: fonts.ui,
    fontSize: 16,
    lineHeight: 22,
    color: colors.headerMuted,
  },
  summaryDivider: {
    width: StyleSheet.hairlineWidth,
    alignSelf: "stretch",
    backgroundColor: "rgba(255,255,255,0.2)",
    marginHorizontal: 8,
  },
  visitCard: {
    gap: 10,
  },
  visitTop: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 10,
  },
  dateBox: {
    backgroundColor: colors.sage,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  dateText: {
    fontFamily: fonts.uiMedium,
    fontSize: 16,
    lineHeight: 22,
    color: colors.ink,
  },
  doctor: {
    flex: 1,
    textAlign: "right",
    fontFamily: fonts.display,
    fontSize: 21,
    lineHeight: 28,
    color: colors.body,
  },
  diagnosisLabel: {
    fontFamily: fonts.uiMedium,
    fontSize: 16,
    lineHeight: 22,
    color: colors.muted,
  },
  diagnosis: {
    fontFamily: fonts.uiBold,
    fontSize: 20,
    lineHeight: 28,
    color: colors.body,
  },
  feeRow: {
    flexDirection: "row",
    alignItems: "center",
    flexWrap: "wrap",
    gap: 8,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.line,
    paddingTop: 10,
  },
  feeLabel: {
    fontFamily: fonts.ui,
    fontSize: 16,
    lineHeight: 23,
    color: colors.muted,
  },
  feeValue: {
    fontFamily: fonts.uiBold,
    fontSize: 18,
    lineHeight: 24,
    color: colors.accent,
    marginRight: 10,
  },
  adviceBox: {
    backgroundColor: colors.wash,
    borderRadius: 14,
    padding: 14,
    gap: 4,
  },
  adviceLabel: {
    fontFamily: fonts.uiBold,
    fontSize: 16,
    lineHeight: 22,
    color: colors.accent,
  },
  advice: {
    fontFamily: fonts.ui,
    fontSize: 17,
    lineHeight: 26,
    color: colors.body,
  },
  footer: {
    fontFamily: fonts.ui,
    fontSize: 16,
    lineHeight: 24,
    color: colors.muted,
    textAlign: "center",
  },
});
