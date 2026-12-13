import React, { useEffect, useState } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";

import { api, type Escort } from "../api";
import type { ScreenProps } from "../navigation";
import { colors, fonts, layout } from "../theme";
import { Btn, Card, Chip, Header, TabBar } from "../ui";

const timeSlots = ["下午 2:30", "下午 3:30", "下午 4:30"];

export default function EscortBookScreen({
  nav,
  params,
  settings,
}: ScreenProps) {
  const escortId = Number(params.escortId || 1);
  const serviceType =
    typeof params.serviceType === "string"
      ? params.serviceType
      : "上門接送・陪睇症";
  const [escort, setEscort] = useState<Escort | null>(null);
  const [slot, setSlot] = useState(timeSlots[0]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    api
      .escorts()
      .then((list) => setEscort(list.find((e) => e.id === escortId) ?? list[0]))
      .catch(() => {});
  }, [escortId]);

  const confirm = async () => {
    setLoading(true);
    try {
      await api.bookEscort({
        escortId,
        serviceType,
        date: "今日",
        time: slot.replace("下午 ", ""),
        hours: 2,
      });
      nav.reset("EscortLive");
    } finally {
      setLoading(false);
    }
  };

  const fee = (escort?.hourlyRate ?? 140) * 2;

  return (
    <View style={styles.page}>
      <Header
        badge="第 3 / 3 步"
        title="確認陪診預約"
        subtitle="睇清楚時間同價錢先撳確認，會自動通知阿女。"
        glyph="約"
        onBack={() => nav.back()}
        big={settings.bigText}
      />

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <Card style={styles.escortCard}>
          <Text style={styles.escortName}>{escort?.name ?? "李姑娘・保健員"}</Text>
          <Text style={styles.escortBadge}>
            {escort?.badge ?? "穿著「同行」反光背心・帶齊工作證"}
          </Text>
          <Text style={styles.escortMeta}>
            服務：{serviceType}
            {"\n"}
            診所：陳惠貞醫師診所（九龍城賈炳達道 12 號）
          </Text>
        </Card>

        <Card style={styles.slotCard}>
          <Text style={styles.sectionLabel}>揀今日會合時間</Text>
          <View style={styles.chips}>
            {timeSlots.map((t) => (
              <Chip
                key={t}
                label={t}
                active={slot === t}
                onPress={() => setSlot(t)}
              />
            ))}
          </View>
        </Card>

        <Card style={styles.priceCard}>
          <View style={styles.priceRow}>
            <Text style={styles.priceLabel}>預計陪診 2 小時</Text>
            <Text style={styles.priceValue}>${fee}</Text>
          </View>
          <Text style={styles.priceHint}>
            確認後會自動傳送陪診員資料同實時進度俾阿女・陳美玲。
          </Text>
        </Card>

        <Btn
          label={`確認預約陪診（$${fee}）`}
          icon="✓"
          loading={loading}
          onPress={confirm}
        />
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
    gap: 14,
  },
  escortCard: {
    gap: 6,
  },
  escortName: {
    fontFamily: fonts.display,
    fontSize: 22,
    color: colors.body,
  },
  escortBadge: {
    fontFamily: fonts.uiBold,
    fontSize: 15,
    color: colors.primaryGreen,
  },
  escortMeta: {
    fontFamily: fonts.ui,
    fontSize: 15,
    lineHeight: 24,
    color: colors.muted,
    marginTop: 4,
  },
  slotCard: {
    gap: 10,
  },
  sectionLabel: {
    fontFamily: fonts.uiBold,
    fontSize: 16,
    color: colors.body,
  },
  chips: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  priceCard: {
    backgroundColor: colors.goldWash,
    borderColor: colors.goldBorder,
    gap: 6,
  },
  priceRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  priceLabel: {
    fontFamily: fonts.uiBold,
    fontSize: 17,
    color: colors.gold,
  },
  priceValue: {
    fontFamily: fonts.uiBold,
    fontSize: 26,
    color: colors.accent,
  },
  priceHint: {
    fontFamily: fonts.ui,
    fontSize: 14,
    lineHeight: 21,
    color: colors.gold,
  },
});
