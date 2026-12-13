import React, { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

import type { ScreenProps } from "../navigation";
import { colors, fonts, layout } from "../theme";
import { Card, Header, TabBar } from "../ui";

export default function AIAssistantScreen({ nav, settings }: ScreenProps) {
  const [listening, setListening] = useState(false);
  const [aiReply, setAiReply] = useState<string | null>(null);

  const toggleListen = () => {
    if (!listening) {
      setListening(true);
      setAiReply(null);
    } else {
      setListening(false);
      setAiReply(
        "我聽到你話：「我想聽日去睇中醫，最好無樓梯。」\n已經幫你搵到九龍城陳惠貞醫師（無樓梯、講廣東話），撳下面就可以即刻睇詳情！"
      );
    }
  };

  const readAdvice = () => {
    setListening(false);
    setAiReply(
      "🔊 正在大聲讀醫囑（廣東話）：\n「容姨你好！陳惠貞醫師叮囑你：膝關節勞損要少上樓梯、多熱敷。李姑娘已經分好 5 日中藥嘅早晚份量，記得飯後半小時用溫水服藥。」"
    );
  };

  return (
    <View style={styles.page}>
      <Header
        tone="plum"
        badge="常駐 AI 助手"
        badgeTone="red"
        title="同行 AI 助手"
        subtitle="唔識撳掣唔使驚！撳下面大掣或者直接講廣東話。"
        glyph="智"
        onBack={nav.canGoBack ? () => nav.back() : undefined}
        big={settings.bigText}
      />

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.grid}>
          <Card
            style={styles.gridCard}
            onPress={() => nav.go("Symptom", { autoListen: false })}
          >
            <View style={[styles.iconBox, styles.bgRed]}>
              <Text style={styles.textRed}>醫</Text>
            </View>
            <Text style={styles.gridTitle}>幫我搵醫師</Text>
            <Text style={styles.gridSub}>講邊度唔舒服{"\n"}即刻篩選診所</Text>
          </Card>

          <Card
            style={styles.gridCard}
            onPress={() => nav.go("EscortService")}
          >
            <View style={[styles.iconBox, styles.bgGreen]}>
              <Text style={styles.textGreen}>陪</Text>
            </View>
            <Text style={styles.gridTitle}>幫我約陪診</Text>
            <Text style={styles.gridSub}>配對懂廣東話{"\n"}實名陪診員</Text>
          </Card>

          <Card style={styles.gridCard} onPress={readAdvice}>
            <View style={[styles.iconBox, styles.bgPlum]}>
              <Text style={styles.textPlum}>讀</Text>
            </View>
            <Text style={styles.gridTitle}>讀醫囑俾我</Text>
            <Text style={styles.gridSub}>大聲廣東話讀{"\n"}食藥注意事項</Text>
          </Card>

          <Card style={styles.gridCard} onPress={() => nav.go("HelpStuck")}>
            <View style={[styles.iconBox, styles.bgWarm]}>
              <Text style={styles.textInk}>女</Text>
            </View>
            <Text style={styles.gridTitle}>搵阿女幫手</Text>
            <Text style={styles.gridSub}>即時傳送畫面{"\n"}叫屋企人接手</Text>
          </Card>
        </View>

        {listening ? (
          <Card style={styles.listenCard}>
            <Text style={styles.listenTitle}>🎙 聽緊… 你講</Text>
            <Text style={styles.listenSub}>
              示範語音：「我想聽日去睇中醫，最好無樓梯。」{"\n"}
              講完之後撳下面「停・搵結果」。
            </Text>
          </Card>
        ) : null}

        {aiReply ? (
          <Card
            style={styles.replyCard}
            onPress={() => nav.go("PractitionerDetail", { id: 1 })}
          >
            <Text style={styles.replyTitle}>AI 廣東話回覆</Text>
            <Text style={styles.replyBody}>{aiReply}</Text>
            <Text style={styles.replyAction}>撳呢度睇陳惠貞醫師詳情 ›</Text>
          </Card>
        ) : null}

        <Pressable
          accessibilityRole="button"
          onPress={toggleListen}
          style={({ pressed }) => [
            styles.voiceBtn,
            listening ? styles.voiceBtnListening : null,
            pressed ? styles.pressed : null,
          ]}
        >
          <View style={styles.voiceCircle}>
            <Text style={styles.voiceMic}>{listening ? "■" : "🎙"}</Text>
          </View>
          <View style={styles.voiceCopy}>
            <Text style={styles.voiceTitle}>
              {listening ? "停・聽完幫我搵" : "撳住同 AI 講廣東話"}
            </Text>
            <Text style={styles.voiceSub}>
              {listening
                ? "正在辨識廣東話語音…"
                : "例如：「我想聽日去睇中醫」"}
            </Text>
          </View>
        </Pressable>

        <Text style={styles.footHint}>
          隨時喺任何畫面撳正下方「AI助手」都會見到我。
        </Text>
      </ScrollView>

      <TabBar active="ai" onNavigate={nav.tab} mode="elder" />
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
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
  },
  gridCard: {
    width: "48%",
    flexGrow: 1,
    padding: 16,
    gap: 8,
  },
  iconBox: {
    width: 44,
    height: 44,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 4,
  },
  bgRed: { backgroundColor: colors.accentWash },
  bgGreen: { backgroundColor: colors.greenWash },
  bgPlum: { backgroundColor: colors.plumWash },
  bgWarm: { backgroundColor: colors.paperDeep },
  textRed: { fontFamily: fonts.display, fontSize: 20, color: colors.accent },
  textGreen: {
    fontFamily: fonts.display,
    fontSize: 20,
    color: colors.primaryGreen,
  },
  textPlum: { fontFamily: fonts.display, fontSize: 20, color: colors.plum },
  textInk: { fontFamily: fonts.display, fontSize: 20, color: colors.body },
  gridTitle: {
    fontFamily: fonts.display,
    fontSize: 19,
    lineHeight: 25,
    color: colors.body,
  },
  gridSub: {
    fontFamily: fonts.ui,
    fontSize: 14,
    lineHeight: 20,
    color: colors.muted,
  },
  listenCard: {
    backgroundColor: colors.accentWash,
    borderColor: colors.accent,
    gap: 6,
  },
  listenTitle: {
    fontFamily: fonts.display,
    fontSize: 20,
    color: colors.accent,
  },
  listenSub: {
    fontFamily: fonts.ui,
    fontSize: 15,
    lineHeight: 23,
    color: colors.body,
  },
  replyCard: {
    backgroundColor: colors.plumWash,
    borderColor: colors.plum,
    gap: 6,
  },
  replyTitle: {
    fontFamily: fonts.uiBold,
    fontSize: 14,
    color: colors.plum,
  },
  replyBody: {
    fontFamily: fonts.ui,
    fontSize: 15,
    lineHeight: 24,
    color: colors.body,
  },
  replyAction: {
    fontFamily: fonts.uiBold,
    fontSize: 15,
    color: colors.primaryGreen,
    marginTop: 4,
  },
  voiceBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    backgroundColor: colors.accent,
    borderBottomWidth: 5,
    borderBottomColor: colors.accentDark,
    borderRadius: layout.cardRadius,
    paddingHorizontal: 18,
    paddingVertical: 18,
  },
  voiceBtnListening: {
    backgroundColor: colors.plum,
    borderBottomColor: colors.ink,
  },
  pressed: {
    opacity: 0.9,
    transform: [{ translateY: 2 }],
  },
  voiceCircle: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: "rgba(255,255,255,0.18)",
    alignItems: "center",
    justifyContent: "center",
  },
  voiceMic: {
    fontSize: 24,
    color: colors.white,
  },
  voiceCopy: {
    flex: 1,
    gap: 2,
  },
  voiceTitle: {
    fontFamily: fonts.display,
    fontSize: 21,
    color: colors.white,
  },
  voiceSub: {
    fontFamily: fonts.ui,
    fontSize: 14,
    color: "rgba(255,255,255,0.88)",
  },
  footHint: {
    fontFamily: fonts.ui,
    fontSize: 14,
    lineHeight: 21,
    color: colors.muted,
    textAlign: "center",
  },
});
