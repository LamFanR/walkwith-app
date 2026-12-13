import React, { useEffect, useState } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";

import { api } from "../api";
import type { ScreenProps } from "../navigation";
import { colors, fonts, layout } from "../theme";
import { Card, Header, TabBar } from "../ui";

export default function MyHomeScreen({
  nav,
  session,
  settings,
}: ScreenProps) {
  const name = session.user?.name?.trim() || "容姨";
  const [unreadCount, setUnreadCount] = useState(3);
  const [visitCount, setVisitCount] = useState(3);

  useEffect(() => {
    api
      .notifications()
      .then((list) => setUnreadCount(list.filter((n) => n.unread).length))
      .catch(() => {});
    api
      .visits(session.token || "u1")
      .then((list) => setVisitCount(list.length))
      .catch(() => {});
  }, [session.token]);

  return (
    <View style={styles.page}>
      <Header
        badge="長者個人檔案"
        title="我的"
        subtitle={`${name}・68 歲・九龍城（膝關節勞損）`}
        glyph="我"
        big={settings.bigText}
      />

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <Card style={styles.rowCard} onPress={() => nav.go("Record")}>
          <View style={[styles.iconBox, styles.iconWarm]}>
            <Text style={styles.iconTextInk}>紀</Text>
          </View>
          <View style={styles.copy}>
            <Text style={styles.title}>我嘅睇症記錄</Text>
            <Text style={styles.sub}>
              共 {visitCount} 次紀錄・隨時翻查醫囑同收據
            </Text>
          </View>
          <Text style={styles.chevron}>›</Text>
        </Card>

        <Card style={styles.rowCard} onPress={() => nav.go("Notifications")}>
          <View style={[styles.iconBox, styles.iconRed]}>
            <Text style={styles.iconTextRed}>通</Text>
          </View>
          <View style={styles.copy}>
            <Text style={styles.title}>通知中心</Text>
            <Text style={styles.sub}>
              {unreadCount > 0
                ? `${unreadCount} 條新消息：車嚟緊・聽日覆診`
                : "全部消息已閱"}
            </Text>
          </View>
          {unreadCount > 0 ? (
            <View style={styles.redBadge}>
              <Text style={styles.redBadgeText}>{unreadCount} 新</Text>
            </View>
          ) : (
            <Text style={styles.chevron}>›</Text>
          )}
        </Card>

        <Card style={styles.rowCard} onPress={() => nav.go("EscortLive")}>
          <View style={[styles.iconBox, styles.iconGreen]}>
            <Text style={styles.iconTextGreen}>陪</Text>
          </View>
          <View style={styles.copy}>
            <Text style={styles.title}>我嘅陪診預約</Text>
            <Text style={styles.sub}>李姑娘（今日 2:30 進行中）</Text>
          </View>
          <Text style={styles.chevron}>›</Text>
        </Card>

        <Card style={styles.rowCard} onPress={() => nav.reset("FamilyHome")}>
          <View style={[styles.iconBox, styles.iconGreen]}>
            <Text style={styles.iconTextGreen}>家</Text>
          </View>
          <View style={styles.copy}>
            <Text style={styles.title}>切換家人版（照顧者）</Text>
            <Text style={styles.sub}>子女專用：實時追蹤・一站式代約</Text>
          </View>
          <Text style={styles.chevron}>›</Text>
        </Card>

        <Card style={styles.rowCard} onPress={() => nav.go("Settings")}>
          <View style={[styles.iconBox, styles.iconWarm]}>
            <Text style={styles.iconTextInk}>設</Text>
          </View>
          <View style={styles.copy}>
            <Text style={styles.title}>字體與系統設定</Text>
            <Text style={styles.sub}>超大字體・廣東話語音・家人配對碼</Text>
          </View>
          <Text style={styles.chevron}>›</Text>
        </Card>
      </ScrollView>

      <TabBar active="me" onNavigate={nav.tab} mode="elder" />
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
  rowCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    paddingVertical: 16,
    paddingHorizontal: 16,
  },
  iconBox: {
    width: 46,
    height: 46,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  iconWarm: {
    backgroundColor: colors.paperDeep,
  },
  iconRed: {
    backgroundColor: colors.accentWash,
  },
  iconGreen: {
    backgroundColor: colors.greenWash,
  },
  iconTextInk: {
    fontFamily: fonts.display,
    fontSize: 20,
    color: colors.body,
  },
  iconTextRed: {
    fontFamily: fonts.display,
    fontSize: 20,
    color: colors.accent,
  },
  iconTextGreen: {
    fontFamily: fonts.display,
    fontSize: 20,
    color: colors.primaryGreen,
  },
  copy: {
    flex: 1,
    gap: 2,
  },
  title: {
    fontFamily: fonts.display,
    fontSize: 19,
    lineHeight: 26,
    color: colors.body,
  },
  sub: {
    fontFamily: fonts.ui,
    fontSize: 14,
    lineHeight: 20,
    color: colors.muted,
  },
  chevron: {
    fontSize: 24,
    color: colors.muted,
  },
  redBadge: {
    backgroundColor: colors.accent,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 4,
  },
  redBadgeText: {
    fontFamily: fonts.uiBold,
    fontSize: 14,
    color: colors.white,
  },
});
