import React from "react";
import {
  Pressable,
  StyleSheet,
  Text,
  View,
  type StyleProp,
  type ViewStyle,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { colors, fonts, layout } from "../theme";

export type HeaderTone = "ink" | "green" | "plum";

type Props = {
  title: string;
  subtitle?: string;
  glyph?: string;
  badge?: string;
  badgeTone?: "green" | "red";
  tone?: HeaderTone;
  onBack?: () => void;
  right?: React.ReactNode;
  big?: boolean;
  children?: React.ReactNode;
  style?: StyleProp<ViewStyle>;
};

const toneBg: Record<HeaderTone, string> = {
  ink: colors.ink,
  green: colors.deepGreen,
  plum: colors.plum,
};

export function Header({
  title,
  subtitle,
  glyph = "同",
  badge,
  badgeTone = "green",
  tone = "ink",
  onBack,
  right,
  big = false,
  children,
  style,
}: Props) {
  const insets = useSafeAreaInsets();
  const hasTopRow = Boolean(onBack || badge || right);

  return (
    <View
      style={[
        styles.header,
        {
          backgroundColor: toneBg[tone],
          paddingTop: insets.top + 14,
        },
        style,
      ]}
    >
      <View pointerEvents="none" style={styles.watermarkWrap}>
        <Text style={styles.watermark}>{glyph}</Text>
      </View>

      {hasTopRow ? (
        <View style={styles.topRow}>
          <View style={styles.topLeft}>
            {onBack ? (
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="返回上一頁"
                onPress={onBack}
                style={({ pressed }) => [
                  styles.back,
                  pressed ? styles.backPressed : null,
                ]}
                hitSlop={8}
              >
                <Text style={styles.backText}>← 返回</Text>
              </Pressable>
            ) : null}

            {badge ? (
              <View
                style={[
                  styles.badge,
                  badgeTone === "red" ? styles.badgeRed : styles.badgeGreen,
                ]}
              >
                <Text style={styles.badgeText}>{badge}</Text>
              </View>
            ) : null}
          </View>

          {right ? <View style={styles.right}>{right}</View> : null}
        </View>
      ) : null}

      <Text
        accessibilityRole="header"
        numberOfLines={2}
        style={[
          styles.title,
          big ? styles.titleBig : null,
          title.includes("\n") ? styles.titleWrap : null,
        ]}
      >
        {title}
      </Text>
      {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
      {children ? <View style={styles.children}>{children}</View> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    paddingHorizontal: layout.pagePadding,
    paddingBottom: 22,
    minHeight: layout.headerMinHeight,
    overflow: "hidden",
  },
  watermarkWrap: {
    ...StyleSheet.absoluteFillObject,
    alignItems: "flex-end",
    justifyContent: "flex-end",
    paddingRight: -16,
    paddingBottom: -44,
  },
  watermark: {
    fontFamily: fonts.display,
    fontSize: 184,
    lineHeight: 204,
    color: colors.watermark,
  },
  topRow: {
    minHeight: 38,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 10,
    gap: 10,
  },
  topLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    flexWrap: "wrap",
    flex: 1,
  },
  back: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.24)",
    backgroundColor: "rgba(255, 255, 255, 0.08)",
  },
  backPressed: {
    backgroundColor: "rgba(255, 255, 255, 0.18)",
  },
  backText: {
    fontFamily: fonts.uiMedium,
    fontSize: 15,
    lineHeight: 20,
    color: colors.white,
  },
  badge: {
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 4,
  },
  badgeGreen: {
    backgroundColor: colors.primaryGreen,
  },
  badgeRed: {
    backgroundColor: colors.accent,
  },
  badgeText: {
    fontFamily: fonts.uiBold,
    fontSize: 14,
    lineHeight: 19,
    color: colors.white,
    letterSpacing: 0.4,
  },
  right: {
    alignItems: "flex-end",
    justifyContent: "center",
  },
  title: {
    fontFamily: fonts.display,
    fontSize: 32,
    lineHeight: 42,
    letterSpacing: 0.6,
    color: colors.white,
  },
  titleBig: {
    fontSize: 38,
    lineHeight: 48,
  },
  titleWrap: {
    fontSize: 30,
    lineHeight: 40,
  },
  subtitle: {
    marginTop: 6,
    fontFamily: fonts.ui,
    fontSize: 15,
    lineHeight: 23,
    color: colors.headerMuted,
    maxWidth: 340,
  },
  children: {
    marginTop: 12,
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
});
