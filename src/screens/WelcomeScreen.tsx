import React from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";

import { DEMO_USER } from "../api";
import type { ScreenProps } from "../navigation";
import { colors, fonts } from "../theme";
import { Btn, Card, Header } from "../ui";

export default function WelcomeScreen({
  nav,
  setSession,
  settings,
}: ScreenProps) {
  const enterAsElder = () => {
    setSession({ token: "u1", phone: DEMO_USER.phone, user: DEMO_USER });
    nav.reset("Home");
  };

  const enterAsFamily = () => {
    setSession({ token: "u1", phone: DEMO_USER.phone, user: DEMO_USER });
    nav.reset("FamilyHome");
  };

  return (
    <View style={styles.page}>
      <Header
        badge="同行 WalkWith"
        title="搵中醫、搵陪診、叫車，一步到位。"
        subtitle="專為長者同屋企人設計：大字、廣東話、實時通知。"
        glyph="同"
        big={settings.bigText}
      />

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <Card style={styles.personaCard}>
          <Text style={styles.kicker}>試驗方案・離線示範</Text>
          <Text style={styles.personaTitle}>揀一個角色即刻試用</Text>
          <Text style={styles.personaBody}>
            所有資料已內嵌於 App 內，長者版同家人版狀態即時互通（例如長者求助會即刻出現喺家人版通知）。
          </Text>
        </Card>

        <Btn
          label="進入長者版（容姨）"
          icon="長"
          onPress={enterAsElder}
        />

        <Btn
          label="進入家人版（照顧者）"
          icon="家"
          variant="green"
          onPress={enterAsFamily}
        />

        <Btn
          label="用電話號碼登入驗證"
          icon="登"
          variant="ghost"
          onPress={() => nav.go("LoginPhone")}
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
    padding: 18,
    gap: 14,
    paddingBottom: 32,
  },
  personaCard: {
    gap: 8,
  },
  kicker: {
    fontFamily: fonts.uiBold,
    fontSize: 14,
    lineHeight: 20,
    color: colors.primaryGreen,
  },
  personaTitle: {
    fontFamily: fonts.display,
    fontSize: 22,
    lineHeight: 30,
    color: colors.body,
  },
  personaBody: {
    fontFamily: fonts.ui,
    fontSize: 16,
    lineHeight: 24,
    color: colors.muted,
  },
});
