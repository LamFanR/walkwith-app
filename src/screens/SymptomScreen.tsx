import React, { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

import type { ScreenProps } from "../navigation";
import { colors, fonts } from "../theme";
import { Btn, Card, Chip, Header, SectionTitle } from "../ui";

const bodyParts = [
  {
    key: "膝頭",
    icon: "膝",
    title: "膝頭痛，行唔到",
    subtitle: "上落樓梯痛、企唔耐",
  },
  {
    key: "腰背",
    icon: "腰",
    title: "腰痠背痛",
    subtitle: "坐低起身都辛苦",
  },
  {
    key: "頭",
    icon: "頭",
    title: "頭暈頭痛",
    subtitle: "成日覺得攰、睡唔好",
  },
  {
    key: "腸胃",
    icon: "胃",
    title: "腸胃唔舒服",
    subtitle: "食唔落、肚脹",
  },
  {
    key: "其他",
    icon: "問",
    title: "其他，講返我知",
    subtitle: "唔知點揀都可以",
  },
];

const durations = ["幾日", "一兩個禮拜", "一個月以上"];

export default function SymptomScreen({ nav, settings }: ScreenProps) {
  const [bodyPart, setBodyPart] = useState("膝頭");
  const [duration, setDuration] = useState("幾日");
  const [walk, setWalk] = useState(true);

  return (
    <View style={styles.page}>
      <Header
        title="邊度唔舒服？"
        subtitle="撳一個，唔使打字。我哋會按你嘅情況排醫師。"
        glyph="症"
        onBack={() => nav.back()}
        big={settings.bigText}
      />

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <SectionTitle>主要唔舒服嘅位置</SectionTitle>
        <View style={styles.grid}>
          {bodyParts.map((item) => {
            const selected = bodyPart === item.key;
            return (
              <Pressable
                key={item.key}
                accessibilityRole="button"
                accessibilityState={{ selected }}
                accessibilityLabel={item.title}
                onPress={() => setBodyPart(item.key)}
                style={({ pressed }) => [
                  styles.option,
                  selected ? styles.optionSelected : null,
                  pressed ? styles.pressed : null,
                ]}
              >
                <View
                  style={[
                    styles.optionIcon,
                    selected ? styles.optionIconSelected : null,
                  ]}
                >
                  <Text
                    style={[
                      styles.optionIconText,
                      selected ? styles.optionIconTextSelected : null,
                    ]}
                  >
                    {item.icon}
                  </Text>
                </View>
                <View style={styles.optionCopy}>
                  <Text
                    style={[
                      styles.optionTitle,
                      selected ? styles.optionTitleSelected : null,
                    ]}
                  >
                    {item.title}
                  </Text>
                  <Text style={styles.optionSubtitle}>{item.subtitle}</Text>
                </View>
                <Text
                  style={[
                    styles.optionCheck,
                    selected ? styles.optionCheckOn : null,
                  ]}
                >
                  {selected ? "✓" : ""}
                </Text>
              </Pressable>
            );
          })}
        </View>

        <SectionTitle>持續咗幾耐？</SectionTitle>
        <View style={styles.chips}>
          {durations.map((item) => (
            <Chip
              key={item}
              label={item}
              active={duration === item}
              onPress={() => setDuration(item)}
            />
          ))}
        </View>

        <Card style={styles.walkCard}>
          <Text style={styles.walkTitle}>行路有冇困難？</Text>
          <Text style={styles.walkBody}>
            我哋會優先安排門口平坦、有斜板或者升降機嘅診所。
          </Text>
          <View style={styles.chips}>
            <Chip
              label="行得到，但好攰"
              active={walk}
              onPress={() => setWalk(true)}
            />
            <Chip
              label="要用拐杖／輪椅"
              active={!walk}
              onPress={() => setWalk(false)}
            />
          </View>
        </Card>

        <Btn
          label="係咁就搵醫師"
          icon="醫"
          onPress={() =>
            nav.go("PractitionerList", {
              bodyPart,
              district: undefined,
            })
          }
        />
        <Text style={styles.footnote}>
          唔肯定都唔緊要，下一步可以自己再揀醫師。
        </Text>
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
    padding: 20,
    paddingBottom: 34,
    gap: 16,
  },
  grid: {
    gap: 12,
  },
  option: {
    backgroundColor: colors.card,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.line,
    padding: 18,
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
  },
  optionSelected: {
    borderColor: colors.ink,
    borderWidth: 2,
    backgroundColor: colors.sage,
  },
  pressed: {
    opacity: 0.85,
  },
  optionIcon: {
    width: 52,
    height: 52,
    borderRadius: 17,
    backgroundColor: colors.wash,
    alignItems: "center",
    justifyContent: "center",
  },
  optionIconSelected: {
    backgroundColor: colors.ink,
  },
  optionIconText: {
    fontFamily: fonts.display,
    fontSize: 24,
    lineHeight: 30,
    color: colors.ink,
  },
  optionIconTextSelected: {
    color: colors.paper,
  },
  optionTitle: {
    fontFamily: fonts.uiBold,
    fontSize: 19,
    lineHeight: 27,
    color: colors.body,
  },
  optionTitleSelected: {
    color: colors.ink,
  },
  optionCopy: {
    flex: 1,
    gap: 2,
  },
  optionSubtitle: {
    fontFamily: fonts.ui,
    fontSize: 16,
    lineHeight: 23,
    color: colors.muted,
  },
  optionCheck: {
    fontFamily: fonts.uiBold,
    fontSize: 18,
    lineHeight: 24,
    color: "transparent",
  },
  optionCheckOn: {
    color: colors.accent,
  },
  chips: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  walkCard: {
    gap: 10,
  },
  walkTitle: {
    fontFamily: fonts.display,
    fontSize: 23,
    lineHeight: 31,
    color: colors.body,
  },
  walkBody: {
    fontFamily: fonts.ui,
    fontSize: 16,
    lineHeight: 25,
    color: colors.muted,
  },
  footnote: {
    fontFamily: fonts.ui,
    fontSize: 16,
    lineHeight: 24,
    color: colors.muted,
    textAlign: "center",
  },
});
