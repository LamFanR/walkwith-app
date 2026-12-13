import React, { useState } from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { api, messageOf, type Booking } from "../api";
import { formatDateZh, shortDateZh, toISODate, addDays } from "../format";
import type { ScreenProps } from "../navigation";
import { colors, fonts } from "../theme";
import {
  Btn,
  Card,
  Chip,
  ErrorNote,
  Header,
  SectionTitle,
} from "../ui";

type Params = {
  practitionerId?: number;
  name?: string;
  feeMin?: number;
  feeMax?: number;
};

const times = ["上午 10:00", "下午 2:30", "下午 4:00"];

export default function BookingScreen({
  nav,
  params,
  session,
  settings,
}: ScreenProps) {
  const route = params as Params;
  const practitionerId = Number(route.practitionerId ?? 0);
  const consultFee = Number(route.feeMin ?? 200);
  const [dateOffset, setDateOffset] = useState(0);
  const [time, setTime] = useState(times[1]);
  const [needRamp, setNeedRamp] = useState(true);
  const [booking, setBooking] = useState<Booking | null>(null);
  const [status, setStatus] = useState<string>("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [updating, setUpdating] = useState(false);
  const [notice, setNotice] = useState("");

  const dates = [addDays(0), addDays(1), addDays(2)];
  const chosenDate = dates[dateOffset];

  const callRide = async () => {
    if (!session.token) {
      nav.go("LoginPhone");
      return;
    }
    if (!practitionerId) {
      setError("未收到醫師資料，請返回上一頁再揀。");
      return;
    }

    setLoading(true);
    setError("");
    setNotice("");
    try {
      const created = await api.createBooking({
        token: session.token,
        practitionerId,
        date: toISODate(chosenDate),
        time,
        needRamp,
      });
      setBooking(created);
      setStatus(created.status || "on_the_way");
    } catch (err) {
      setError(messageOf(err, "預約失敗，請再試一次。"));
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (next: "arrived" | "cancelled") => {
    if (!booking) return;
    setUpdating(true);
    setError("");
    try {
      await api.setBookingStatus(booking.id, next);
      setStatus(next);
      setNotice(
        next === "arrived"
          ? "已通知司機你上咗車，坐穩先。"
          : "預約已取消，你可以再約過。"
      );
    } catch (err) {
      setError(messageOf(err, "更新預約失敗，請再試一次。"));
    } finally {
      setUpdating(false);
    }
  };

  const goFee = () => {
    nav.go("Fee", {
      bookingId: booking?.id,
      practitionerId,
      consultFee,
      medicineFee: 120,
      rideFee: 70,
      practitionerName: route.name,
    });
  };

  return (
    <View style={styles.page}>
      <Header
        title={booking ? "車已經安排" : "預約接載"}
        subtitle={
          booking
            ? `去 ${route.name ?? "診所"}・${formatDateZh(booking.date)} ${booking.time ?? ""}`
            : `${route.name ?? "醫師"}・${formatDateZh(
                toISODate(chosenDate)
              )}`
        }
        glyph="車"
        onBack={() => nav.back()}
        big={settings.bigText}
      />

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {error ? <ErrorNote message={error} /> : null}

        {!booking ? (
          <>
            <Card style={styles.rideCard}>
              <Text style={styles.rideTitle}>復康車直達門口</Text>
              <Text style={styles.rideBody}>
                司機會扶你上車；如果需要斜板，我哋會安排有斜板嘅車。
              </Text>

              <Text style={styles.fieldLabel}>邊一日？</Text>
              <View style={styles.chips}>
                {dates.map((date, index) => (
                  <Chip
                    key={index}
                    label={
                      index === 0
                        ? "今日"
                        : index === 1
                          ? "聽日"
                          : shortDateZh(toISODate(date))
                    }
                    active={dateOffset === index}
                    onPress={() => setDateOffset(index)}
                  />
                ))}
              </View>

              <Text style={styles.fieldLabel}>幾點？</Text>
              <View style={styles.chips}>
                {times.map((item) => (
                  <Chip
                    key={item}
                    label={item}
                    active={time === item}
                    onPress={() => setTime(item)}
                  />
                ))}
              </View>

              <Text style={styles.fieldLabel}>需要斜板嗎？</Text>
              <View style={styles.chips}>
                <Chip
                  label="需要斜板"
                  icon="♿"
                  active={needRamp}
                  onPress={() => setNeedRamp(true)}
                />
                <Chip
                  label="唔需要"
                  active={!needRamp}
                  onPress={() => setNeedRamp(false)}
                />
              </View>
            </Card>

            <Btn
              label="叫車去診所"
              icon="車"
              loading={loading}
              onPress={callRide}
            />
            <Text style={styles.footnote}>
              唔會即刻扣錢，車費會同診金一齊喺收費頁顯示。
            </Text>
          </>
        ) : (
          <>
            <Card style={styles.plateCard}>
              <Text style={styles.plateLabel}>車牌</Text>
              <Text style={styles.plate}>{booking.plate}</Text>
              <Text style={styles.driver}>司機：{booking.driver}</Text>
              <Text style={styles.eta}>{booking.eta}</Text>
              <View style={styles.statusPill}>
                <View style={styles.statusDot} />
                <Text style={styles.statusText}>
                  {status === "arrived"
                    ? "已上車"
                    : status === "cancelled"
                      ? "已取消"
                      : "司機正在過嚟"}
                </Text>
              </View>
            </Card>

            <View style={styles.infoGrid}>
              <View style={styles.infoCell}>
                <Text style={styles.infoLabel}>日期</Text>
                <Text style={styles.infoValue}>
                  {formatDateZh(booking.date)}
                </Text>
              </View>
              <View style={styles.infoCell}>
                <Text style={styles.infoLabel}>時間</Text>
                <Text style={styles.infoValue}>{booking.time ?? "未定"}</Text>
              </View>
              <View style={styles.infoCell}>
                <Text style={styles.infoLabel}>斜板</Text>
                <Text style={styles.infoValue}>
                  {booking.need_ramp ? "需要" : "唔需要"}
                </Text>
              </View>
            </View>

            {notice ? <Text style={styles.notice}>{notice}</Text> : null}

            {status === "cancelled" ? (
              <>
                <Btn
                  label="再約一次"
                  icon="↻"
                  variant="secondary"
                  onPress={() => {
                    setBooking(null);
                    setStatus("");
                    setNotice("");
                  }}
                />
                <Btn label="返首頁" icon="首" variant="ghost" onPress={() => nav.tab("home")} />
              </>
            ) : (
              <>
                <Btn
                  label="我上咗車"
                  icon="✓"
                  loading={updating}
                  disabled={status === "arrived"}
                  onPress={() => updateStatus("arrived")}
                />
                <Btn
                  label="去收費"
                  icon="費"
                  variant="secondary"
                  onPress={goFee}
                />
                <Btn
                  label="取消預約"
                  icon="×"
                  variant="ghost"
                  disabled={updating || status === "arrived"}
                  onPress={() => updateStatus("cancelled")}
                />
              </>
            )}

            <SectionTitle>上車前要知</SectionTitle>
            <Card style={styles.tipCard}>
              <Text style={styles.tipText}>
                司機會打電話俾你。上車前確認車牌同司機名，唔使心急。如果等超過 15
                分鐘，可以喺「我的」度求助。
              </Text>
            </Card>
          </>
        )}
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
    paddingBottom: 36,
    gap: 14,
  },
  rideCard: {
    gap: 10,
  },
  rideTitle: {
    fontFamily: fonts.display,
    fontSize: 26,
    lineHeight: 34,
    color: colors.body,
  },
  rideBody: {
    fontFamily: fonts.ui,
    fontSize: 17,
    lineHeight: 26,
    color: colors.muted,
  },
  fieldLabel: {
    marginTop: 10,
    fontFamily: fonts.uiBold,
    fontSize: 16,
    lineHeight: 22,
    color: colors.body,
  },
  chips: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  plateCard: {
    alignItems: "center",
    gap: 4,
    backgroundColor: colors.ink,
    borderColor: colors.ink,
  },
  plateLabel: {
    fontFamily: fonts.uiMedium,
    fontSize: 16,
    lineHeight: 22,
    letterSpacing: 3,
    color: colors.headerMuted,
  },
  plate: {
    fontFamily: fonts.display,
    fontSize: 46,
    lineHeight: 58,
    letterSpacing: 4,
    color: colors.paper,
  },
  driver: {
    fontFamily: fonts.uiMedium,
    fontSize: 18,
    lineHeight: 26,
    color: colors.paper,
  },
  eta: {
    fontFamily: fonts.ui,
    fontSize: 17,
    lineHeight: 25,
    color: colors.headerMuted,
  },
  statusPill: {
    marginTop: 10,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    borderRadius: 20,
    backgroundColor: "rgba(255,255,255,0.08)",
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.sage,
  },
  statusText: {
    fontFamily: fonts.uiMedium,
    fontSize: 16,
    lineHeight: 22,
    color: colors.paper,
  },
  infoGrid: {
    flexDirection: "row",
    gap: 10,
  },
  infoCell: {
    flex: 1,
    backgroundColor: colors.card,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.line,
    padding: 14,
    gap: 3,
  },
  infoLabel: {
    fontFamily: fonts.uiMedium,
    fontSize: 16,
    lineHeight: 22,
    color: colors.muted,
  },
  infoValue: {
    fontFamily: fonts.uiBold,
    fontSize: 17,
    lineHeight: 24,
    color: colors.body,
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
  tipCard: {
    backgroundColor: colors.wash,
    borderStyle: "dashed",
  },
  tipText: {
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
