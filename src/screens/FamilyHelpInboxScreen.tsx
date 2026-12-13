import React, { useEffect, useState } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";

import { api, type HelpAlert } from "../api";
import type { ScreenProps } from "../navigation";
import { colors, fonts, layout } from "../theme";
import { Btn, Card, Header, TabBar } from "../ui";

export default function FamilyHelpInboxScreen({ nav, settings }: ScreenProps) {
  const [alerts, setAlerts] = useState<HelpAlert[]>([]);

  const load = () => {
    api.helpAlerts().then(setAlerts).catch(() => {});
  };

  useEffect(load, []);

  const takeOver = async (id: number) => {
    await api.resolveHelpAlert(id);
    load();
    nav.go("FamilyRemoteBook");
  };

  return (
    <View style={styles.page}>
      <Header
        tone="green"
        badge="緊急協助"
        badgeTone="red"
        title="容姨求助通知"
        subtitle="容姨撳咗求助掣，你可以直接遙距接手幫佢搞掂。"
        glyph="助"
        onBack={nav.canGoBack ? () => nav.back() : undefined}
        big={settings.bigText}
      />

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {alerts.map((alert) => (
          <Card
            key={alert.id}
            style={[
              styles.alertCard,
              !alert.resolved ? styles.alertUrgent : styles.alertDone,
            ]}
          >
            <View style={styles.head}>
              <Text style={styles.stepTitle}>喺「{alert.step}」卡住</Text>
              <View
                style={[
                  styles.statusBadge,
                  alert.resolved ? styles.badgeDone : styles.badgeUrgent,
                ]}
              >
                <Text style={styles.badgeText}>
                  {alert.resolved ? "已處理" : "待接手"}
                </Text>
              </View>
            </View>
            <Text style={styles.meta}>
              時間：{alert.time}
              {"\n"}
              地點：{alert.location}
              {"\n"}
              狀況：{alert.detail}
            </Text>

            {!alert.resolved ? (
              <View style={styles.actions}>
                <Btn
                  label="立即遙距接手代約"
                  icon="✓"
                  onPress={() => takeOver(alert.id)}
                />
                <Btn
                  label="直接打電話俾容姨"
                  icon="☏"
                  variant="green"
                  onPress={() =>
                    nav.go("CallLive", {
                      name: "容姨",
                      role: `求助中：${alert.step}`,
                    })
                  }
                />
              </View>
            ) : null}
          </Card>
        ))}
      </ScrollView>

      <TabBar active="fHelp" onNavigate={nav.tab} mode="family" />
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
  alertCard: {
    gap: 10,
  },
  alertUrgent: {
    borderLeftWidth: 5,
    borderLeftColor: colors.accent,
  },
  alertDone: {
    opacity: 0.72,
  },
  head: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 8,
  },
  stepTitle: {
    flex: 1,
    fontFamily: fonts.display,
    fontSize: 20,
    color: colors.body,
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 4,
  },
  badgeUrgent: { backgroundColor: colors.accent },
  badgeDone: { backgroundColor: colors.primaryGreen },
  badgeText: {
    fontFamily: fonts.uiBold,
    fontSize: 13,
    color: colors.white,
  },
  meta: {
    fontFamily: fonts.ui,
    fontSize: 15,
    lineHeight: 24,
    color: colors.muted,
  },
  actions: {
    marginTop: 6,
    gap: 10,
  },
});
