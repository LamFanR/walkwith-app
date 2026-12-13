import React, { useEffect, useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { api, messageOf, type Practitioner } from "../api";
import {
  accessFlags,
  accessSummary,
  formatFeeRange,
} from "../format";
import type { ScreenProps } from "../navigation";
import { colors, fonts } from "../theme";
import {
  Btn,
  Card,
  ErrorNote,
  Header,
  LoadingNote,
  SectionTitle,
  Stars,
} from "../ui";

export default function PractitionerDetailScreen({
  nav,
  params,
  settings,
}: ScreenProps) {
  const id = Number((params as { id?: number }).id ?? 0);
  const [practitioner, setPractitioner] = useState<Practitioner | null>(null);
  const [error, setError] = useState("");

  const load = () => {
    setError("");
    setPractitioner(null);
    api
      .practitioner(id)
      .then(setPractitioner)
      .catch((err) => setError(messageOf(err)));
  };

  useEffect(load, [id]);

  const book = () => {
    if (!practitioner) return;
    nav.go("Booking", {
      practitionerId: practitioner.id,
      name: practitioner.name,
      feeMin: practitioner.fee_min,
      feeMax: practitioner.fee_max,
    });
  };

  return (
    <View style={styles.page}>
      <Header
        title={practitioner?.name ?? "醫師詳情"}
        subtitle={
          practitioner
            ? `註冊中醫 ${practitioner.reg_no}・${practitioner.district}`
            : "載入緊醫師資料"
        }
        glyph="診"
        onBack={() => nav.back()}
        big={settings.bigText}
      />

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {error ? <ErrorNote message={error} /> : null}
        {error ? <Btn label="再試一次" icon="↻" variant="ghost" onPress={load} /> : null}
        {!practitioner && !error ? <LoadingNote label="搵緊醫師資料…" /> : null}

        {practitioner ? (
          <>
            <Card style={styles.priceCard}>
              <View style={styles.priceTop}>
                <View style={styles.avatar}>
                  <Text style={styles.avatarText}>
                    {practitioner.name.slice(0, 1)}
                  </Text>
                </View>
                <View style={styles.priceCopy}>
                  <Text style={styles.priceLabel}>診金範圍</Text>
                  <Text style={styles.price}>
                    {formatFeeRange(
                      practitioner.fee_min,
                      practitioner.fee_max
                    )}
                  </Text>
                  <Stars
                    rating={practitioner.rating}
                    reviews={practitioner.reviews}
                  />
                </View>
              </View>
              <View style={styles.divider} />
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>地址</Text>
                <Text style={styles.infoValue}>{practitioner.address}</Text>
              </View>
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>路程</Text>
                <Text style={styles.infoValue}>
                  {practitioner.district}・行 {practitioner.minutes_walk} 分鐘
                </Text>
              </View>
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>服務</Text>
                <Text style={styles.infoValue}>{practitioner.services}</Text>
              </View>
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>語言</Text>
                <Text style={styles.infoValue}>{practitioner.languages}</Text>
              </View>
            </Card>

            <SectionTitle>門口同設施</SectionTitle>
            <View style={styles.accessGrid}>
              {accessFlags(practitioner).map((flag) => (
                <View
                  key={flag.label}
                  style={[
                    styles.accessCell,
                    flag.ok ? styles.accessOk : styles.accessNo,
                  ]}
                >
                  <Text style={styles.accessLabel}>{flag.label}</Text>
                  <Text style={styles.accessNote}>{flag.note}</Text>
                  <Text
                    style={[
                      styles.accessMark,
                      flag.ok ? styles.accessMarkOk : styles.accessMarkNo,
                    ]}
                  >
                    {flag.ok ? "✓" : "×"}
                  </Text>
                </View>
              ))}
            </View>
            <Text style={styles.accessSummary}>
              無障礙重點：{accessSummary(practitioner)}
            </Text>

            <Card style={styles.reviewCard}>
              <Text style={styles.reviewKicker}>長者點講</Text>
              <Text style={styles.reviewText}>
                「醫師講得好清楚，職員仲扶我上車。收費同 App 寫嘅一樣，無多收錢。」
              </Text>
              <Text style={styles.reviewMeta}>
                {practitioner.rating} 分・{practitioner.reviews} 位長者用過
              </Text>
            </Card>

            <Btn
              label="預約接載"
              icon="車"
              onPress={book}
              accessibilityHint="預約醫師同安排復康車"
            />
            <Text style={styles.footnote}>
              一架車直達門口，可以要求斜板。上車前會顯示車牌同司機。
            </Text>
          </>
        ) : null}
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
  priceCard: {
    gap: 12,
  },
  priceTop: {
    flexDirection: "row",
    gap: 14,
    alignItems: "center",
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 21,
    backgroundColor: colors.ink,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: {
    fontFamily: fonts.display,
    fontSize: 30,
    lineHeight: 38,
    color: colors.paper,
  },
  priceCopy: {
    flex: 1,
    gap: 3,
  },
  priceLabel: {
    fontFamily: fonts.uiMedium,
    fontSize: 16,
    lineHeight: 22,
    color: colors.muted,
    letterSpacing: 1,
  },
  price: {
    fontFamily: fonts.uiBold,
    fontSize: 27,
    lineHeight: 34,
    color: colors.accent,
  },
  divider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: colors.line,
  },
  infoRow: {
    flexDirection: "row",
    gap: 14,
    alignItems: "flex-start",
  },
  infoLabel: {
    width: 56,
    fontFamily: fonts.uiMedium,
    fontSize: 16,
    lineHeight: 24,
    color: colors.muted,
  },
  infoValue: {
    flex: 1,
    fontFamily: fonts.ui,
    fontSize: 17,
    lineHeight: 25,
    color: colors.body,
  },
  accessGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  accessCell: {
    width: "48%",
    borderRadius: 16,
    borderWidth: 1,
    padding: 14,
    gap: 3,
  },
  accessOk: {
    backgroundColor: colors.successWash,
    borderColor: "rgba(62, 98, 73, 0.3)",
  },
  accessNo: {
    backgroundColor: colors.dangerWash,
    borderColor: "rgba(163, 52, 39, 0.25)",
  },
  accessLabel: {
    fontFamily: fonts.uiBold,
    fontSize: 17,
    lineHeight: 24,
    color: colors.ink,
  },
  accessNote: {
    fontFamily: fonts.ui,
    fontSize: 16,
    lineHeight: 23,
    color: colors.muted,
  },
  accessMark: {
    position: "absolute",
    right: 12,
    top: 10,
    fontFamily: fonts.uiBold,
    fontSize: 18,
    lineHeight: 24,
  },
  accessMarkOk: {
    color: colors.success,
  },
  accessMarkNo: {
    color: colors.accent,
  },
  accessSummary: {
    fontFamily: fonts.ui,
    fontSize: 16,
    lineHeight: 24,
    color: colors.muted,
  },
  reviewCard: {
    backgroundColor: colors.sage,
    borderColor: colors.sageDark,
    gap: 8,
  },
  reviewKicker: {
    fontFamily: fonts.uiBold,
    fontSize: 16,
    lineHeight: 22,
    color: colors.ink,
    letterSpacing: 0.5,
  },
  reviewText: {
    fontFamily: fonts.uiMedium,
    fontSize: 17,
    lineHeight: 28,
    color: colors.ink,
  },
  reviewMeta: {
    fontFamily: fonts.ui,
    fontSize: 16,
    lineHeight: 23,
    color: colors.ink,
  },
  footnote: {
    fontFamily: fonts.ui,
    fontSize: 16,
    lineHeight: 24,
    color: colors.muted,
    textAlign: "center",
  },
});
