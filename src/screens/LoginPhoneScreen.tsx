import React, { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { api, messageOf } from "../api";
import type { ScreenProps } from "../navigation";
import { colors, fonts } from "../theme";
import { Btn, Card, ErrorNote, Field, Header } from "../ui";

export default function LoginPhoneScreen({ nav, settings }: ScreenProps) {
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const sendCode = async () => {
    const cleaned = phone.replace(/\D/g, "");
    if (cleaned.length < 6) {
      setError("請輸入最少 6 位電話號碼。");
      return;
    }

    setLoading(true);
    setError("");
    try {
      const result = await api.sendCode(cleaned);
      nav.go("LoginCode", {
        phone: cleaned,
        demoCode: result.demoCode,
      });
    } catch (err) {
      setError(messageOf(err, "發送驗證碼失敗，請再試一次。"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.page}>
      <Header
        title="登入"
        subtitle="用電話號碼接收驗證碼，唔使記密碼。"
        glyph="登"
        onBack={() => nav.back()}
        big={settings.bigText}
      />

      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <Card style={styles.formCard}>
            <Field
              label="電話號碼"
              value={phone}
              onChangeText={(text) => {
                setPhone(text.replace(/[^\d\s]/g, ""));
                if (error) setError("");
              }}
              placeholder="例如 9123 4567"
              keyboardType="phone-pad"
              maxLength={9}
              autoFocus
              autoComplete="tel"
              returnKeyType="send"
              onSubmitEditing={sendCode}
              helper="我哋會 send 一個 6 位驗證碼俾你。"
            />

            {error ? <ErrorNote message={error} /> : null}

            <Btn
              label="發送驗證碼"
              icon="碼"
              loading={loading}
              onPress={sendCode}
              disabled={phone.replace(/\D/g, "").length < 6}
            />
          </Card>

          <Card style={styles.demoCard}>
            <Text style={styles.demoLabel}>示範模式</Text>
            <Text style={styles.demoText}>
              用任何一個香港電話號碼都可以試。驗證碼會喺下一頁顯示，唔會真正 send
              SMS。
            </Text>
          </Card>

          <Text style={styles.privacy}>
            電話號碼只會用嚟登入、預約同通知你行程，唔會俾第三方。
          </Text>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: colors.paper,
  },
  flex: {
    flex: 1,
  },
  content: {
    padding: 20,
    paddingBottom: 34,
    gap: 16,
  },
  formCard: {
    gap: 18,
  },
  demoCard: {
    backgroundColor: colors.sage,
    borderColor: colors.sageDark,
    gap: 8,
  },
  demoLabel: {
    fontFamily: fonts.uiBold,
    fontSize: 16,
    lineHeight: 22,
    color: colors.ink,
    letterSpacing: 0.5,
  },
  demoText: {
    fontFamily: fonts.ui,
    fontSize: 16,
    lineHeight: 25,
    color: colors.ink,
  },
  privacy: {
    fontFamily: fonts.ui,
    fontSize: 16,
    lineHeight: 24,
    color: colors.muted,
    textAlign: "center",
    paddingHorizontal: 8,
  },
});
