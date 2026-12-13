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

type Params = { phone?: string; demoCode?: string };

export default function LoginCodeScreen({
  nav,
  params,
  setSession,
  settings,
}: ScreenProps) {
  const route = params as Params;
  const phone = route.phone ?? "";
  const [code, setCode] = useState("");
  const [demoCode, setDemoCode] = useState(route.demoCode ?? "");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);

  const verify = async () => {
    if (!phone) {
      setError("未收到電話號碼，請返回上一頁再試。");
      return;
    }
    if (code.length !== 6) {
      setError("請輸入 6 位驗證碼。");
      return;
    }

    setLoading(true);
    setError("");
    setNotice("");
    try {
      const result = await api.verify(phone, code);
      setSession({
        token: result.token,
        phone: result.user.phone,
        user: result.user,
      });
      nav.reset("Home");
    } catch (err) {
      setError(messageOf(err, "驗證失敗，請再試一次。"));
    } finally {
      setLoading(false);
    }
  };

  const resend = async () => {
    if (!phone) return;
    setResending(true);
    setError("");
    setNotice("");
    try {
      const result = await api.sendCode(phone);
      setDemoCode(result.demoCode);
      setCode("");
      setNotice("驗證碼已經再 send 一次。");
    } catch (err) {
      setError(messageOf(err, "重新發送失敗，請再試一次。"));
    } finally {
      setResending(false);
    }
  };

  return (
    <View style={styles.page}>
      <Header
        title="輸入驗證碼"
        subtitle={`已經 send 去 ${phone || "你嘅電話"}。`}
        glyph="碼"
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
          {demoCode ? (
            <Card style={styles.demoCard}>
              <Text style={styles.demoLabel}>今次嘅示範驗證碼</Text>
              <Text style={styles.demoCode}>{demoCode}</Text>
              <Text style={styles.demoHint}>
                後台未接駁 SMS，所以呢個就係有效驗證碼。記住佢，再喺下面輸入。
              </Text>
            </Card>
          ) : null}

          <Card style={styles.formCard}>
            <Field
              label="6 位驗證碼"
              value={code}
              onChangeText={(text) => {
                setCode(text.replace(/\D/g, "").slice(0, 6));
                if (error) setError("");
                if (notice) setNotice("");
              }}
              placeholder="••••••"
              keyboardType="number-pad"
              maxLength={6}
              autoFocus
              autoComplete="one-time-code"
              letterSpacing={8}
              returnKeyType="done"
              onSubmitEditing={verify}
              helper="未收到？可以撳下面再 send 一次。"
            />

            {error ? <ErrorNote message={error} /> : null}
            {notice ? <Text style={styles.notice}>{notice}</Text> : null}

            <Btn
              label="驗證並登入"
              icon="✓"
              loading={loading}
              disabled={code.length !== 6}
              onPress={verify}
            />
          </Card>

          <Btn
            label="再 send 一次"
            icon="↻"
            variant="ghost"
            loading={resending}
            onPress={resend}
          />

          <Text style={styles.footnote}>
            驗證碼 10 分鐘內有效。如果電話號碼打錯，返回上一頁就可以改。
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
  demoCard: {
    backgroundColor: colors.sage,
    borderColor: colors.sageDark,
    gap: 6,
    alignItems: "center",
  },
  demoLabel: {
    fontFamily: fonts.uiBold,
    fontSize: 16,
    lineHeight: 22,
    color: colors.ink,
    letterSpacing: 1,
  },
  demoCode: {
    fontFamily: fonts.display,
    fontSize: 46,
    lineHeight: 58,
    letterSpacing: 10,
    color: colors.accent,
  },
  demoHint: {
    fontFamily: fonts.ui,
    fontSize: 16,
    lineHeight: 24,
    color: colors.ink,
    textAlign: "center",
  },
  formCard: {
    gap: 18,
  },
  notice: {
    fontFamily: fonts.uiMedium,
    fontSize: 16,
    lineHeight: 24,
    color: colors.success,
    backgroundColor: colors.successWash,
    borderRadius: 14,
    padding: 14,
  },
  footnote: {
    fontFamily: fonts.ui,
    fontSize: 16,
    lineHeight: 24,
    color: colors.muted,
    textAlign: "center",
    paddingHorizontal: 10,
  },
});
