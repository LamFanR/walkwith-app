import React, { useEffect, useState } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";

import type { ScreenProps } from "../navigation";
import { colors, fonts, layout } from "../theme";
import { Btn, Card, Header } from "../ui";

export default function CallLiveScreen({ nav, params, settings }: ScreenProps) {
  const name =
    typeof params.name === "string" ? params.name : "阿女・陳美玲";
  const role =
    typeof params.role === "string"
      ? params.role
      : "主要家人聯絡人・免提擴音中";
  const [seconds, setSeconds] = useState(0);
  const [speaker, setSpeaker] = useState(true);
  const [muted, setMuted] = useState(false);

  useEffect(() => {
    const id = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, []);

  const mm = String(Math.floor(seconds / 60)).padStart(2, "0");
  const ss = String(seconds % 60).padStart(2, "0");

  return (
    <View style={styles.page}>
      <Header
        tone="green"
        badge={speaker ? "免提擴音中" : "聽筒通話中"}
        badgeTone="red"
        title="正在通話中"
        subtitle="已經自動開啟免提（擴音），直接講嘢就聽到。"
        glyph="通"
        big={settings.bigText}
      />

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <Card style={styles.callerCard}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{name.slice(0, 1)}</Text>
          </View>
          <Text style={styles.callerName}>{name}</Text>
          <Text style={styles.callerRole}>{role}</Text>
          <Text style={styles.timer}>
            通話時間  {mm}:{ss}
          </Text>
        </Card>

        <View style={styles.controls}>
          <Btn
            label={speaker ? "擴音：已開" : "擴音：已關"}
            icon="🔊"
            variant={speaker ? "green" : "ghost"}
            style={styles.halfBtn}
            onPress={() => setSpeaker((v) => !v)}
          />
          <Btn
            label={muted ? "已靜音" : "靜音"}
            icon="🎙"
            variant={muted ? "secondary" : "ghost"}
            style={styles.halfBtn}
            onPress={() => setMuted((v) => !v)}
          />
        </View>

        <Btn
          label="收線"
          icon="✕"
          onPress={() => nav.back()}
        />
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
    padding: layout.pagePadding,
    paddingBottom: 32,
    gap: 16,
  },
  callerCard: {
    alignItems: "center",
    paddingVertical: 28,
    gap: 8,
  },
  avatar: {
    width: 84,
    height: 84,
    borderRadius: 42,
    backgroundColor: colors.primaryGreen,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 6,
  },
  avatarText: {
    fontFamily: fonts.display,
    fontSize: 38,
    color: colors.white,
  },
  callerName: {
    fontFamily: fonts.display,
    fontSize: 26,
    color: colors.body,
  },
  callerRole: {
    fontFamily: fonts.ui,
    fontSize: 15,
    color: colors.muted,
    textAlign: "center",
  },
  timer: {
    marginTop: 8,
    fontFamily: fonts.uiBold,
    fontSize: 22,
    color: colors.primaryGreen,
  },
  controls: {
    flexDirection: "row",
    gap: 12,
  },
  halfBtn: {
    flex: 1,
  },
});
