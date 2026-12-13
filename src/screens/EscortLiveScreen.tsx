import React, { useEffect, useState } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";

import { api, type EscortBooking, type TrackStep } from "../api";
import type { ScreenProps } from "../navigation";
import { colors, fonts, layout } from "../theme";
import { Btn, Card, Header, TabBar } from "../ui";

export default function EscortLiveScreen({ nav, settings }: ScreenProps) {
  const [booking, setBooking] = useState<EscortBooking | null>(null);
  const [steps, setSteps] = useState<TrackStep[]>([]);

  useEffect(() => {
    api.activeEscort().then(setBooking).catch(() => {});
    api.trackTimeline().then(setSteps).catch(() => {});
  }, []);

  return (
    <View style={styles.page}>
      <Header
        badge="實時保護中"
        title="陪診進行中"
        subtitle={`${booking?.escortName ?? "李姑娘"}陪緊你睇症，屋企人已經收到實時進度。`}
        glyph="護"
        tone="green"
        onBack={() => nav.back()}
        big={settings.bigText}
      />

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <Card style={styles.liveCard}>
          <Text style={styles.liveTitle}>
            {booking?.escortName ?? "李姑娘"}・陪緊你
          </Text>
          <Text style={styles.liveSub}>
            目前位置：{booking?.location ?? "陳惠貞醫師診所（賈炳達道）"}
          </Text>
          <Text style={styles.liveMeta}>
            服務：{booking?.serviceType ?? "上門接送・陪睇症"}（預計{" "}
            {booking?.etaHome ?? "16:00 送容姨返九龍城"}）
          </Text>
        </Card>

        <Card style={styles.timelineCard}>
          {steps.map((s) => (
            <View key={s.time} style={styles.stepRow}>
              <Text
                style={[
                  styles.stepDot,
                  s.state === "done"
                    ? styles.dotDone
                    : s.state === "current"
                      ? styles.dotCurrent
                      : styles.dotUpcoming,
                ]}
              >
                {s.state === "done" ? "✓" : s.state === "current" ? "●" : "○"}
              </Text>
              <Text
                style={[
                  styles.stepText,
                  s.state === "done"
                    ? styles.textDone
                    : s.state === "current"
                      ? styles.textCurrent
                      : styles.textUpcoming,
                ]}
              >
                {s.time}  {s.label}
              </Text>
            </View>
          ))}
        </Card>

        <Btn
          label={`打俾陪診員${booking?.escortName ?? "李姑娘"}`}
          icon="☏"
          variant="green"
          onPress={() =>
            nav.go("CallLive", {
              name: `陪診員・${booking?.escortName ?? "李姑娘"}`,
              role: "今日負責陪睇症・懂廣東話",
            })
          }
        />

        <Btn
          label="睇症完畢・去計費俾錢"
          icon="$"
          onPress={() =>
            nav.go("Fee", {
              practitionerId: 1,
              consultFee: 200,
              medicineFee: 120,
              rideFee: 70,
              practitionerName: "陳惠貞 醫師",
            })
          }
        />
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
  liveCard: {
    backgroundColor: colors.greenWash,
    borderColor: colors.primaryGreen,
    gap: 6,
  },
  liveTitle: {
    fontFamily: fonts.display,
    fontSize: 22,
    color: colors.primaryGreenDark,
  },
  liveSub: {
    fontFamily: fonts.uiBold,
    fontSize: 16,
    color: colors.body,
  },
  liveMeta: {
    fontFamily: fonts.ui,
    fontSize: 14,
    color: colors.muted,
  },
  timelineCard: {
    gap: 14,
  },
  stepRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  stepDot: {
    width: 22,
    fontSize: 17,
    textAlign: "center",
  },
  dotDone: { color: colors.primaryGreen },
  dotCurrent: { color: colors.accent },
  dotUpcoming: { color: colors.muted },
  stepText: {
    flex: 1,
    fontFamily: fonts.uiMedium,
    fontSize: 16,
    lineHeight: 23,
  },
  textDone: { color: colors.primaryGreen },
  textCurrent: { fontFamily: fonts.uiBold, color: colors.accent },
  textUpcoming: { color: colors.muted },
});
