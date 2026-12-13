import React, { useState } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";

import { api } from "../api";
import type { ScreenProps } from "../navigation";
import { colors, fonts, layout } from "../theme";
import { Btn, Card, Chip, Header, TabBar } from "../ui";

const dates = ["10 月 22 日（四）2:30", "10 月 24 日（六）10:30"];
const cars = ["無障礙車（需輪椅斜板）", "普通四座的士"];

export default function FamilyRemoteBookScreen({
  nav,
  session,
  settings,
}: ScreenProps) {
  const [date, setDate] = useState(dates[0]);
  const [car, setCar] = useState(cars[0]);
  const [withEscort, setWithEscort] = useState(true);
  const [done, setDone] = useState(false);

  const confirm = async () => {
    await api.createBooking({
      token: session.token || "u1",
      practitionerId: 1,
      date: "2026-10-22",
      time: "14:30",
      needRamp: car.includes("斜板"),
    });
    if (withEscort) {
      await api.bookEscort({
        escortId: 1,
        serviceType: "上門接送・陪睇症",
        date: "10 月 22 日",
        time: "2:30",
        hours: 2,
      });
    }
    setDone(true);
  };

  return (
    <View style={styles.page}>
      <Header
        tone="green"
        badge="家人版 · 代約"
        title={done ? "已幫容姨約好！" : "一站式代容姨約"}
        subtitle={
          done
            ? "診所、無障礙車同陪診員全部安排妥當，已自動同步到容姨手機。"
            : "一次過安排診所、無障礙車同陪診員，容姨唔使自己撳。"
        }
        glyph="代"
        onBack={nav.canGoBack ? () => nav.back() : undefined}
        big={settings.bigText}
      />

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {!done ? (
          <>
            <Card style={styles.card}>
              <Text style={styles.kicker}>1. 中醫診所</Text>
              <Text style={styles.mainTitle}>中醫：陳惠貞醫師</Text>
              <Text style={styles.sub}>九龍城賈炳達道 12 號・無樓梯平坦入口</Text>
              <View style={styles.chips}>
                {dates.map((d) => (
                  <Chip
                    key={d}
                    label={d}
                    active={date === d}
                    onPress={() => setDate(d)}
                  />
                ))}
              </View>
            </Card>

            <Card style={styles.card}>
              <Text style={styles.kicker}>2. 接送安排</Text>
              <View style={styles.chips}>
                {cars.map((c) => (
                  <Chip
                    key={c}
                    label={c}
                    active={car === c}
                    onPress={() => setCar(c)}
                  />
                ))}
              </View>
            </Card>

            <Card style={styles.card}>
              <Text style={styles.kicker}>3. 陪診員安排</Text>
              <View style={styles.chips}>
                <Chip
                  label="安排李姑娘全程陪診（+$280）"
                  active={withEscort}
                  onPress={() => setWithEscort(true)}
                />
                <Chip
                  label="今次唔使陪診"
                  active={!withEscort}
                  onPress={() => setWithEscort(false)}
                />
              </View>
            </Card>

            <Btn
              label="確認一站式代約並通知容姨"
              icon="✓"
              onPress={confirm}
            />
          </>
        ) : (
          <>
            <Card style={styles.doneCard}>
              <Text style={styles.doneTitle}>預約摘要</Text>
              <Text style={styles.doneBody}>
                診所：陳惠貞醫師（九龍城）{"\n"}
                時間：{date}
                {"\n"}
                交通：{car}
                {"\n"}
                陪診：{withEscort ? "李姑娘（註冊保健員）" : "不需要"}
              </Text>
            </Card>
            <Btn
              label="睇實時追蹤"
              icon="◎"
              variant="green"
              onPress={() => nav.reset("FamilyLiveTrack")}
            />
            <Btn
              label="返回家人版總覽"
              icon="⌂"
              variant="secondary"
              onPress={() => nav.reset("FamilyHome")}
            />
          </>
        )}
      </ScrollView>

      <TabBar active="fBook" onNavigate={nav.tab} mode="family" />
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
  mainTitle: {
    fontFamily: fonts.display,
    fontSize: 20,
    color: colors.body,
  },
  sub: {
    fontFamily: fonts.ui,
    fontSize: 14,
    color: colors.muted,
  },
  chips: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginTop: 4,
  },
  doneCard: {
    backgroundColor: colors.greenWash,
    borderColor: colors.primaryGreen,
    gap: 8,
  },
  doneTitle: {
    fontFamily: fonts.display,
    fontSize: 21,
    color: colors.primaryGreenDark,
  },
  doneBody: {
    fontFamily: fonts.ui,
    fontSize: 16,
    lineHeight: 26,
    color: colors.body,
  },
});
