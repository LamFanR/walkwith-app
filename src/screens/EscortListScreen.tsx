import React, { useEffect, useState } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";

import { api, type Escort } from "../api";
import type { ScreenProps } from "../navigation";
import { colors, fonts, layout } from "../theme";
import { Card, Header, TabBar } from "../ui";

export default function EscortListScreen({
  nav,
  params,
  settings,
}: ScreenProps) {
  const serviceType =
    typeof params.serviceType === "string"
      ? params.serviceType
      : "上門接送・陪睇症";
  const [list, setList] = useState<Escort[]>([]);

  useEffect(() => {
    api.escorts().then(setList).catch(() => {});
  }, []);

  return (
    <View style={styles.page}>
      <Header
        badge="第 2 / 3 步"
        title="揀陪診員"
        subtitle="已按九龍城及懂廣東話排好，撳落去睇詳情同預約。"
        glyph="選"
        onBack={() => nav.back()}
        big={settings.bigText}
      />

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.modeBanner}>
          <Text style={styles.modeBannerText}>已揀方式：{serviceType}</Text>
        </View>

        {list.map((escort) => (
          <Card
            key={escort.id}
            style={styles.card}
            onPress={() =>
              nav.go("EscortBook", { escortId: escort.id, serviceType })
            }
          >
            <View style={styles.head}>
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>{escort.name.slice(0, 1)}</Text>
              </View>
              <View style={styles.copy}>
                <Text style={styles.name}>{escort.name}</Text>
                <Text style={styles.title}>{escort.title}</Text>
              </View>
              <View style={styles.priceBox}>
                <Text style={styles.price}>${escort.hourlyRate}</Text>
                <Text style={styles.priceUnit}>/ 小時</Text>
              </View>
            </View>

            <Text style={styles.skills}>{escort.skills}</Text>
            <View style={styles.foot}>
              <Text style={styles.rating}>
                ★★★★★ {escort.rating.toFixed(1)}（{escort.reviews} 位長者推薦）
              </Text>
              <Text style={styles.pick}>揀佢 ›</Text>
            </View>
          </Card>
        ))}
      </ScrollView>

      <TabBar active="doctors" onNavigate={nav.tab} mode="elder" />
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
  modeBanner: {
    backgroundColor: colors.greenWash,
    borderRadius: 6,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  modeBannerText: {
    fontFamily: fonts.uiBold,
    fontSize: 15,
    color: colors.primaryGreen,
  },
  card: {
    gap: 10,
  },
  head: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.primaryGreen,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: {
    fontFamily: fonts.display,
    fontSize: 22,
    color: colors.white,
  },
  copy: {
    flex: 1,
    gap: 2,
  },
  name: {
    fontFamily: fonts.display,
    fontSize: 19,
    color: colors.body,
  },
  title: {
    fontFamily: fonts.ui,
    fontSize: 14,
    color: colors.muted,
  },
  priceBox: {
    alignItems: "flex-end",
  },
  price: {
    fontFamily: fonts.uiBold,
    fontSize: 20,
    color: colors.accent,
  },
  priceUnit: {
    fontFamily: fonts.ui,
    fontSize: 12,
    color: colors.muted,
  },
  skills: {
    fontFamily: fonts.uiMedium,
    fontSize: 15,
    color: colors.body,
  },
  foot: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderTopWidth: 1,
    borderTopColor: colors.line,
    paddingTop: 10,
  },
  rating: {
    fontFamily: fonts.uiBold,
    fontSize: 14,
    color: colors.gold,
  },
  pick: {
    fontFamily: fonts.uiBold,
    fontSize: 15,
    color: colors.primaryGreen,
  },
});
