import React from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

import type { ScreenProps } from "../navigation";
import { colors, fonts, layout } from "../theme";
import { Btn, Card, Header, TabBar } from "../ui";

const modes = [
  {
    key: "上門接送・陪睇症",
    glyph: "車",
    tone: "green" as const,
    desc: "屋企樓下接 → 見醫師 → 攞藥送返屋企",
  },
  {
    key: "診所門口會合",
    glyph: "位",
    tone: "red" as const,
    desc: "提早 15 分鐘門口等你，幫手登記覆診",
  },
  {
    key: "聽醫囑・代攞藥",
    glyph: "藥",
    tone: "warm" as const,
    desc: "寫低醫師叮囑並影相傳俾阿女阿仔",
  },
];

export default function EscortServiceScreen({ nav, settings }: ScreenProps) {
  return (
    <View style={styles.page}>
      <Header
        badge="第 1 / 3 步"
        title="搵陪診員"
        subtitle="實名陪診員全程照顧你，每一步會自動通知屋企人。"
        glyph="陪"
        onBack={() => nav.back()}
        big={settings.bigText}
      />

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* One-tap Rebook Card */}
        <Card style={styles.rebookCard}>
          <View style={styles.rebookIcon}>
            <Text style={styles.rebookIconText}>陪</Text>
          </View>
          <View style={styles.rebookCopy}>
            <Text style={styles.rebookTitle}>一鍵重約：李姑娘</Text>
            <Text style={styles.rebookSub}>上次陪診 5★ 好評・熟九龍城診所</Text>
          </View>
          <Pressable
            accessibilityRole="button"
            onPress={() =>
              nav.go("EscortBook", {
                escortId: 1,
                serviceType: "上門接送・陪睇症",
              })
            }
            style={({ pressed }) => [
              styles.rebookBtn,
              pressed ? styles.pressed : null,
            ]}
          >
            <Text style={styles.rebookBtnText}>即約</Text>
          </Pressable>
        </Card>

        <Text style={styles.sectionHint}>或選擇今次需要嘅陪診方式：</Text>

        {modes.map((m) => (
          <Card
            key={m.key}
            style={styles.modeCard}
            onPress={() => nav.go("EscortList", { serviceType: m.key })}
          >
            <View
              style={[
                styles.modeIcon,
                m.tone === "green"
                  ? styles.bgGreen
                  : m.tone === "red"
                    ? styles.bgRed
                    : styles.bgWarm,
              ]}
            >
              <Text
                style={[
                  styles.modeIconText,
                  m.tone === "green"
                    ? styles.textGreen
                    : m.tone === "red"
                      ? styles.textRed
                      : styles.textInk,
                ]}
              >
                {m.glyph}
              </Text>
            </View>
            <View style={styles.modeCopy}>
              <Text style={styles.modeTitle}>{m.key}</Text>
              <Text style={styles.modeSub}>{m.desc}</Text>
            </View>
            <Text style={styles.chevron}>›</Text>
          </Card>
        ))}

        <Btn
          label="睇全部合適陪診員"
          icon="⌕"
          onPress={() => nav.go("EscortList", { serviceType: "上門接送・陪睇症" })}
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
    gap: 12,
  },
  pressed: {
    opacity: 0.85,
  },
  rebookCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    padding: 16,
  },
  rebookIcon: {
    width: 48,
    height: 48,
    borderRadius: 8,
    backgroundColor: colors.primaryGreen,
    alignItems: "center",
    justifyContent: "center",
  },
  rebookIconText: {
    fontFamily: fonts.display,
    fontSize: 22,
    color: colors.white,
  },
  rebookCopy: {
    flex: 1,
    gap: 2,
  },
  rebookTitle: {
    fontFamily: fonts.display,
    fontSize: 18,
    lineHeight: 24,
    color: colors.body,
  },
  rebookSub: {
    fontFamily: fonts.ui,
    fontSize: 13,
    lineHeight: 19,
    color: colors.muted,
  },
  rebookBtn: {
    backgroundColor: colors.accent,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 6,
  },
  rebookBtnText: {
    fontFamily: fonts.uiBold,
    fontSize: 15,
    color: colors.white,
  },
  sectionHint: {
    fontFamily: fonts.uiMedium,
    fontSize: 15,
    color: colors.muted,
    marginTop: 4,
  },
  modeCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    padding: 16,
  },
  modeIcon: {
    width: 46,
    height: 46,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  bgGreen: { backgroundColor: colors.greenWash },
  bgRed: { backgroundColor: colors.accentWash },
  bgWarm: { backgroundColor: colors.paperDeep },
  modeIconText: {
    fontFamily: fonts.display,
    fontSize: 20,
  },
  textGreen: { color: colors.primaryGreen },
  textRed: { color: colors.accent },
  textInk: { color: colors.body },
  modeCopy: {
    flex: 1,
    gap: 2,
  },
  modeTitle: {
    fontFamily: fonts.display,
    fontSize: 18,
    lineHeight: 25,
    color: colors.body,
  },
  modeSub: {
    fontFamily: fonts.ui,
    fontSize: 14,
    lineHeight: 20,
    color: colors.muted,
  },
  chevron: {
    fontSize: 24,
    color: colors.muted,
  },
});
