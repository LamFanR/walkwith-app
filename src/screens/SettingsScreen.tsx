import React, { useEffect, useState } from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

import {
  api,
  messageOf,
  type FamilyMember,
} from "../api";
import { formatPhone } from "../format";
import type { AppSettings, ScreenProps } from "../navigation";
import { colors, fonts } from "../theme";
import {
  Btn,
  Card,
  Chip,
  ErrorNote,
  Field,
  Header,
  Row,
  SectionTitle,
  TabBar,
} from "../ui";

function Toggle({
  value,
  onChange,
  label,
}: {
  value: boolean;
  onChange: (next: boolean) => void;
  label: string;
}) {
  return (
    <Pressable
      accessibilityRole="switch"
      accessibilityLabel={label}
      accessibilityState={{ checked: value }}
      onPress={() => onChange(!value)}
      style={styles.toggleHit}
    >
      <View style={[styles.toggle, value ? styles.toggleOn : null]}>
        <View
          style={[
            styles.knob,
            value ? styles.knobOn : null,
          ]}
        />
      </View>
    </Pressable>
  );
}

export default function SettingsScreen({
  nav,
  session,
  setSession,
  settings,
  setSettings,
}: ScreenProps) {
  const [name, setName] = useState(session.user?.name ?? "");
  const [savingName, setSavingName] = useState(false);
  const [nameNotice, setNameNotice] = useState("");
  const [error, setError] = useState("");

  const [family, setFamily] = useState<FamilyMember[]>([]);
  const [familyName, setFamilyName] = useState("");
  const [familyRelation, setFamilyRelation] = useState("女兒");
  const [familyBusy, setFamilyBusy] = useState(false);
  const [familyNotice, setFamilyNotice] = useState("");
  const [claimCode, setClaimCode] = useState("");
  const [claimBusy, setClaimBusy] = useState(false);

  const [helpBusy, setHelpBusy] = useState(false);
  const [helpNotice, setHelpNotice] = useState("");

  const token = session.token;

  const loadFamily = () => {
    if (!token) {
      setFamily([]);
      return;
    }
    api
      .family(token)
      .then(setFamily)
      .catch(() => setFamily([]));
  };

  useEffect(loadFamily, [token]);

  const saveName = async () => {
    if (!token) {
      setError("請先登入先可以儲存個人資料。");
      return;
    }
    setSavingName(true);
    setError("");
    setNameNotice("");
    try {
      await api.saveProfile({ token, name: name.trim() });
      setSession((prev) => ({
        ...prev,
        user: prev.user ? { ...prev.user, name: name.trim() } : prev.user,
      }));
      setNameNotice("已經儲存，首頁會用呢個名招呼你。");
    } catch (err) {
      setError(messageOf(err, "儲存失敗，請再試一次。"));
    } finally {
      setSavingName(false);
    }
  };

  const addFamily = async () => {
    if (!token) {
      setError("請先登入先可以加家人。");
      return;
    }
    if (!familyName.trim()) {
      setError("請輸入家人嘅稱呼。");
      return;
    }
    setFamilyBusy(true);
    setError("");
    setFamilyNotice("");
    try {
      const member = await api.pairFamily({
        token,
        name: familyName.trim(),
        relation: familyRelation,
        role: "can_view",
      });
      setFamily((rows) => [...rows, member]);
      setFamilyName("");
      setFamilyNotice(
        `已加入 ${member.name}。配對碼 ${member.pair_code}，叫佢喺自己電話輸入就得。`
      );
    } catch (err) {
      setError(messageOf(err, "加入家人失敗，請再試一次。"));
    } finally {
      setFamilyBusy(false);
    }
  };

  const claim = async () => {
    if (!token) {
      setError("請先登入先可以配對。");
      return;
    }
    if (!claimCode.trim()) {
      setError("請輸入 4 位配對碼。");
      return;
    }
    setClaimBusy(true);
    setError("");
    setFamilyNotice("");
    try {
      await api.claimFamily(token, claimCode.trim());
      setClaimCode("");
      setFamilyNotice("配對成功，你而家可以幫家人睇行程。");
      loadFamily();
    } catch (err) {
      setError(messageOf(err, "配對失敗，請確認配對碼。"));
    } finally {
      setClaimBusy(false);
    }
  };

  const askForHelp = async () => {
    if (!token) {
      setError("請先登入先可以求助。");
      return;
    }
    setHelpBusy(true);
    setError("");
    setHelpNotice("");
    try {
      await api.help({
        token,
        step: "settings",
        contact: session.phone,
        message: "我唔係好識用 App，想職員打電話教我。",
      });
      setHelpNotice("收到你嘅求助，我哋會盡快打電話俾你。");
    } catch (err) {
      setError(messageOf(err, "送出求助失敗，請再試一次。"));
    } finally {
      setHelpBusy(false);
    }
  };

  const updateSettings = (patch: Partial<AppSettings>) => {
    setSettings((prev) => ({ ...prev, ...patch }));
  };

  const logout = () => {
    setSession({ token: null, phone: "", user: null });
    nav.reset("Welcome");
  };

  return (
    <View style={styles.page}>
      <Header
        title="我的"
        subtitle="設定大字、語言同家人幫助，全部喺呢度。"
        glyph="我"
        right={
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="返回首頁"
            onPress={() => nav.tab("home")}
            style={styles.homePill}
          >
            <Text style={styles.homeText}>首頁</Text>
          </Pressable>
        }
        big={settings.bigText}
      />

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {error ? <ErrorNote message={error} /> : null}

        <Card style={styles.profileCard}>
          <View style={styles.profileTop}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>
                {(session.user?.name || "街").slice(0, 1)}
              </Text>
            </View>
            <View style={styles.profileCopy}>
              <Text style={styles.profileName}>
                {session.user?.name || "未設定稱呼"}
              </Text>
              <Text style={styles.profilePhone}>
                {session.phone ? formatPhone(session.phone) : "未登入"}
              </Text>
            </View>
          </View>

          {token ? (
            <>
              <Field
                label="點稱呼你？"
                value={name}
                onChangeText={(text) => {
                  setName(text);
                  setNameNotice("");
                }}
                placeholder="例如 陳伯"
                helper="只會用嚟喺首頁同收據上面稱呼你。"
              />
              {nameNotice ? (
                <Text style={styles.notice}>{nameNotice}</Text>
              ) : null}
              <Btn
                label="儲存稱呼"
                icon="✓"
                variant="secondary"
                loading={savingName}
                onPress={saveName}
              />
            </>
          ) : (
            <Btn label="登入" icon="登" onPress={() => nav.go("LoginPhone")} />
          )}
        </Card>

        <SectionTitle>顯示同語言</SectionTitle>
        <Card style={styles.settingsCard}>
          <View style={styles.settingRow}>
            <View style={styles.settingCopy}>
              <Text style={styles.settingTitle}>大字模式</Text>
              <Text style={styles.settingHint}>
                標題同主要文字再放大，睇得舒服啲。
              </Text>
            </View>
            <Toggle
              label="大字模式"
              value={settings.bigText}
              onChange={(next) => updateSettings({ bigText: next })}
            />
          </View>

          <View style={styles.settingDivider} />

          <View style={styles.settingRow}>
            <View style={styles.settingCopy}>
              <Text style={styles.settingTitle}>家人幫助版</Text>
              <Text style={styles.settingHint}>
                開啟之後，首頁會提示家人可以幫手。
              </Text>
            </View>
            <Toggle
              label="家人幫助版"
              value={settings.familyHelp}
              onChange={(next) => updateSettings({ familyHelp: next })}
            />
          </View>

          <View style={styles.settingDivider} />

          <Text style={styles.settingTitle}>語言</Text>
          <Text style={styles.settingHint}>語音提示同按鈕文字會跟住轉。</Text>
          <View style={styles.chips}>
            <Chip
              label="廣東話"
              active={settings.language === "yue"}
              onPress={() => updateSettings({ language: "yue" })}
            />
            <Chip
              label="中文"
              active={settings.language === "zh"}
              onPress={() => updateSettings({ language: "zh" })}
            />
          </View>
        </Card>

        {token ? (
          <>
            <SectionTitle>家人同行</SectionTitle>
            <Card style={styles.familyCard}>
              {family.length === 0 ? (
                <Text style={styles.familyEmpty}>
                  仲未加家人。加咗之後，佢哋可以幫你睇行程同覆診紀錄。
                </Text>
              ) : (
                family.map((member) => (
                  <View key={member.id} style={styles.memberRow}>
                    <View style={styles.memberAvatar}>
                      <Text style={styles.memberAvatarText}>
                        {member.name.slice(0, 1)}
                      </Text>
                    </View>
                    <View style={styles.memberCopy}>
                      <Text style={styles.memberName}>{member.name}</Text>
                      <Text style={styles.memberMeta}>
                        {member.relation}・
                        {member.paired ? "已配對" : "未配對"}
                      </Text>
                    </View>
                    <View style={styles.codePill}>
                      <Text style={styles.codeLabel}>配對碼</Text>
                      <Text style={styles.code}>{member.pair_code}</Text>
                    </View>
                  </View>
                ))
              )}

              <View style={styles.settingDivider} />

              <Field
                label="家人稱呼"
                value={familyName}
                onChangeText={setFamilyName}
                placeholder="例如 阿女"
              />
              <View style={styles.chips}>
                {["女兒", "兒子", "太太", "朋友"].map((relation) => (
                  <Chip
                    key={relation}
                    label={relation}
                    active={familyRelation === relation}
                    onPress={() => setFamilyRelation(relation)}
                  />
                ))}
              </View>
              {familyNotice ? (
                <Text style={styles.notice}>{familyNotice}</Text>
              ) : null}
              <Btn
                label="加入家人"
                icon="家"
                loading={familyBusy}
                onPress={addFamily}
              />

              <View style={styles.settingDivider} />
              <Field
                label="我收到配對碼"
                value={claimCode}
                onChangeText={(text) =>
                  setClaimCode(text.replace(/\D/g, "").slice(0, 4))
                }
                placeholder="4 位數字"
                keyboardType="number-pad"
                maxLength={4}
              />
              <Btn
                label="確認配對"
                icon="✓"
                variant="ghost"
                loading={claimBusy}
                onPress={claim}
              />
            </Card>
          </>
        ) : null}

        <SectionTitle>需要幫手？</SectionTitle>
        <Card style={styles.helpCard}>
          <Text style={styles.helpTitle}>唔識用，唔使怕</Text>
          <Text style={styles.helpBody}>
            撳一下，我哋會打電話教你用，或者叫家人過嚟幫手。
          </Text>
          {helpNotice ? <Text style={styles.notice}>{helpNotice}</Text> : null}
          <Btn
            label="請職員打電話俾我"
            icon="電"
            variant="secondary"
            loading={helpBusy}
            onPress={askForHelp}
          />
        </Card>

        <SectionTitle>帳戶</SectionTitle>
        <Card style={styles.listCard}>
          <Row
            icon="協"
            title="服務條款同私隱"
            subtitle="你嘅資料只會用嚟安排同行"
            right={<Text style={styles.rowRight}>已閱讀</Text>}
          />
          <Row
            icon="登"
            title={token ? "登出" : "登入"}
            subtitle={token ? "登出之後要再收驗證碼" : "用電話號碼登入"}
            onPress={token ? logout : () => nav.go("LoginPhone")}
            last
          />
        </Card>

        <Text style={styles.version}>WalkWith 同行・v1.0・香港</Text>
      </ScrollView>

      <TabBar active="me" onNavigate={nav.tab} />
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
    paddingBottom: 28,
    gap: 14,
  },
  homePill: {
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.22)",
    backgroundColor: "rgba(255,255,255,0.07)",
    paddingHorizontal: 16,
    paddingVertical: 9,
  },
  homeText: {
    fontFamily: fonts.uiMedium,
    fontSize: 16,
    lineHeight: 22,
    color: colors.paper,
  },
  profileCard: {
    gap: 14,
  },
  profileTop: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 20,
    backgroundColor: colors.ink,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: {
    fontFamily: fonts.display,
    fontSize: 28,
    lineHeight: 36,
    color: colors.paper,
  },
  profileCopy: {
    flex: 1,
    gap: 2,
  },
  profileName: {
    fontFamily: fonts.display,
    fontSize: 25,
    lineHeight: 33,
    color: colors.body,
  },
  profilePhone: {
    fontFamily: fonts.ui,
    fontSize: 16,
    lineHeight: 23,
    color: colors.muted,
    letterSpacing: 0.5,
  },
  notice: {
    fontFamily: fonts.uiMedium,
    fontSize: 16,
    lineHeight: 24,
    color: colors.success,
    backgroundColor: colors.successWash,
    borderRadius: 12,
    padding: 12,
  },
  settingsCard: {
    gap: 12,
  },
  settingRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
  },
  settingCopy: {
    flex: 1,
    gap: 3,
  },
  settingTitle: {
    fontFamily: fonts.uiBold,
    fontSize: 18,
    lineHeight: 25,
    color: colors.body,
  },
  settingHint: {
    fontFamily: fonts.ui,
    fontSize: 16,
    lineHeight: 23,
    color: colors.muted,
  },
  settingDivider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: colors.line,
    marginVertical: 4,
  },
  toggleHit: {
    padding: 6,
  },
  toggle: {
    width: 56,
    height: 34,
    borderRadius: 17,
    backgroundColor: colors.neutralSlab,
    padding: 4,
    justifyContent: "center",
  },
  toggleOn: {
    backgroundColor: colors.accent,
  },
  knob: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: colors.card,
    alignSelf: "flex-start",
  },
  knobOn: {
    alignSelf: "flex-end",
  },
  chips: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  familyCard: {
    gap: 12,
  },
  familyEmpty: {
    fontFamily: fonts.ui,
    fontSize: 16,
    lineHeight: 24,
    color: colors.muted,
  },
  memberRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  memberAvatar: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: colors.sage,
    alignItems: "center",
    justifyContent: "center",
  },
  memberAvatarText: {
    fontFamily: fonts.display,
    fontSize: 20,
    lineHeight: 26,
    color: colors.ink,
  },
  memberCopy: {
    flex: 1,
    gap: 1,
  },
  memberName: {
    fontFamily: fonts.uiBold,
    fontSize: 17,
    lineHeight: 24,
    color: colors.body,
  },
  memberMeta: {
    fontFamily: fonts.ui,
    fontSize: 16,
    lineHeight: 22,
    color: colors.muted,
  },
  codePill: {
    alignItems: "center",
    backgroundColor: colors.wash,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  codeLabel: {
    fontFamily: fonts.ui,
    fontSize: 16,
    lineHeight: 20,
    color: colors.muted,
  },
  code: {
    fontFamily: fonts.uiBold,
    fontSize: 20,
    lineHeight: 26,
    color: colors.accent,
    letterSpacing: 2,
  },
  helpCard: {
    backgroundColor: colors.sage,
    borderColor: colors.sageDark,
    gap: 10,
  },
  helpTitle: {
    fontFamily: fonts.display,
    fontSize: 24,
    lineHeight: 32,
    color: colors.ink,
  },
  helpBody: {
    fontFamily: fonts.ui,
    fontSize: 17,
    lineHeight: 26,
    color: colors.ink,
  },
  listCard: {
    padding: 0,
    overflow: "hidden",
  },
  rowRight: {
    fontFamily: fonts.ui,
    fontSize: 16,
    lineHeight: 22,
    color: colors.muted,
  },
  version: {
    fontFamily: fonts.ui,
    fontSize: 16,
    lineHeight: 24,
    color: colors.sageDark,
    textAlign: "center",
    paddingTop: 4,
  },
});
