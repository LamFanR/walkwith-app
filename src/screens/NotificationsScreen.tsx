import React, { useEffect, useState } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";

import { api, type NotificationItem } from "../api";
import type { ScreenProps } from "../navigation";
import { colors, fonts, layout } from "../theme";
import { Btn, Card, Header, TabBar } from "../ui";

export default function NotificationsScreen({ nav, settings }: ScreenProps) {
  const [items, setItems] = useState<NotificationItem[]>([]);

  const load = () => {
    api.notifications().then(setItems).catch(() => {});
  };

  useEffect(load, []);

  const markAllRead = async () => {
    await api.markAllNotificationsRead();
    load();
  };

  return (
    <View style={styles.page}>
      <Header
        badge="通知中心"
        title="最新消息"
        subtitle="陪診進度、車程同覆診提醒都會喺呢度出現。"
        glyph="通"
        onBack={() => nav.back()}
        big={settings.bigText}
      />

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {items.map((item) => (
          <Card
            key={item.id}
            style={[
              styles.card,
              item.unread ? styles.cardUnread : null,
            ]}
          >
            <View style={styles.head}>
              <Text style={styles.title}>{item.title}</Text>
              <Text style={styles.time}>{item.time}</Text>
            </View>
            <Text style={styles.body}>{item.body}</Text>
          </Card>
        ))}

        <Btn
          label="全部標記為已讀"
          icon="✓"
          variant="secondary"
          onPress={markAllRead}
        />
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
  card: {
    gap: 6,
  },
  cardUnread: {
    borderLeftWidth: 4,
    borderLeftColor: colors.accent,
  },
  head: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 8,
  },
  title: {
    flex: 1,
    fontFamily: fonts.uiBold,
    fontSize: 17,
    lineHeight: 24,
    color: colors.body,
  },
  time: {
    fontFamily: fonts.ui,
    fontSize: 13,
    color: colors.muted,
  },
  body: {
    fontFamily: fonts.ui,
    fontSize: 15,
    lineHeight: 23,
    color: colors.muted,
  },
});
