import React, { useEffect, useState } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";

import { api, type TrackStep } from "../api";
import type { ScreenProps } from "../navigation";
import { colors, fonts, layout } from "../theme";
import { Btn, Card, Header, TabBar } from "../ui";

export default function FamilyLiveTrackScreen({ nav, settings }: ScreenProps) {
  const [steps, setSteps] = useState<TrackStep[]>([]);

  useEffect(() => {
    api.trackTimeline().then(setSteps).catch(() => {});
  }, []);

  return (
    <View style={styles.page}>
      <Header
        tone="green"
        badge="家人版 · 實時"
        title="實時追蹤容姨"
        subtitle="由上車到返屋企，每一步時間同地點一目了然。"
        glyph="蹤"
        onBack={nav.canGoBack ? () => nav.back() : undefined}
        big={settings.bigText}
      />

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <Card style={styles.escortCard}>
          <View style={styles.iconBox}>
            <Text style={styles.iconText}>陪</Text>
          </View>
          <View style={styles.copy}>
            <Text style={styles.escortTitle}>陪診員：李姑娘</Text>
            <Text style={styles.escortSub}>
              註冊保健員・預計 16:00 送容姨返九龍城
            </Text>
          </View>
        </Card>

        <Card style={styles.timelineCard}>
          {steps.map((s) => (
            <View key={s.time} style={styles.row}>
              <Text
                style={[
                  styles.dot,
                  s.state === "done"
                    ? styles.done
                    : s.state === "current"
                      ? styles.current
                      : styles.upcoming,
                ]}
              >
                {s.state === "done" ? "✓" : s.state === "current" ? "●" : "○"}
              </Text>
              <Text
                style={[
                  styles.stepText,
                  s.state === "done"
                    ? styles.done
                    : s.state === "current"
                      ? styles.currentBold
                      : styles.upcoming,
                ]}
              >
                {s.time}  {s.label}
              </Text>
            </View>
          ))}
        </Card>

        <Btn
          label="打俾陪診員李姑娘"
          icon="☏"
          variant="green"
          onPress={() =>
            nav.go("CallLive", {
              name: "陪診員・李姑娘",
              role: "註冊保健員・正在診所陪容姨",
            })
          }
        />

        <Btn
          label="直接打俾容姨"
          icon="☏"
          variant="secondary"
          onPress={() =>
            nav.go("CallLive", {
              name: "容姨",
              role: "九龍城・陳惠貞醫師診所",
            })
          }
        />
      </ScrollView>

      <TabBar active="fTrack" onNavigate={nav.tab} mode="family" />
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
  escortCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
  },
  iconBox: {
    width: 48,
    height: 48,
    borderRadius: 8,
    backgroundColor: colors.greenWash,
    alignItems: "center",
    justifyContent: "center",
  },
  iconText: {
    fontFamily: fonts.display,
    fontSize: 22,
    color: colors.primaryGreen,
  },
  copy: {
    flex: 1,
    gap: 2,
  },
  escortTitle: {
    fontFamily: fonts.display,
    fontSize: 19,
    color: colors.body,
  },
  escortSub: {
    fontFamily: fonts.ui,
    fontSize: 14,
    color: colors.muted,
  },
  timelineCard: {
    gap: 14,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  dot: {
    width: 22,
    fontSize: 17,
    textAlign: "center",
  },
  stepText: {
    flex: 1,
    fontFamily: fonts.uiMedium,
    fontSize: 16,
    lineHeight: 23,
  },
  done: { color: colors.primaryGreen },
  current: { color: colors.accent },
  currentBold: { fontFamily: fonts.uiBold, color: colors.accent },
  upcoming: { color: colors.muted },
});
