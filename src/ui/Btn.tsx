import React from "react";
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  View,
  type StyleProp,
  type ViewStyle,
} from "react-native";

import { colors, fonts, layout } from "../theme";
import { Icon, isIconName, type IconName } from "./WalkWithIcon";

export type BtnVariant = "primary" | "green" | "secondary" | "ghost";

const GLYPH_TO_ICON: Record<string, IconName> = {
  "⌂": "home",
  "⌕": "search",
  "✦": "assistant",
  "☏": "phone",
  "◎": "pin",
  "▤": "records",
  "✓": "check",
  "→": "arrow",
  "←": "chevron",
  "♥": "heart",
  "★": "star",
  "✚": "cross",
  "?": "question",
  "？": "question",
  "📅": "calendar",
  "🎙": "mic",
};

type Props = {
  label: string;
  onPress?: () => void;
  icon?: string;
  variant?: BtnVariant;
  disabled?: boolean;
  loading?: boolean;
  style?: StyleProp<ViewStyle>;
  labelSize?: number;
  accessibilityHint?: string;
};

const palettes = {
  primary: {
    face: colors.accent,
    slab: colors.accentDark,
    text: colors.white,
    icon: colors.white,
  },
  green: {
    face: colors.primaryGreen,
    slab: colors.primaryGreenDark,
    text: colors.white,
    icon: colors.white,
  },
  secondary: {
    face: colors.sage,
    slab: colors.sageDark,
    text: colors.ink,
    icon: colors.ink,
  },
  ghost: {
    face: colors.card,
    slab: colors.neutralSlab,
    text: colors.body,
    icon: colors.accent,
  },
} as const;

export function Btn({
  label,
  onPress,
  icon,
  variant = "primary",
  disabled = false,
  loading = false,
  style,
  labelSize,
  accessibilityHint,
}: Props) {
  const palette = palettes[variant];
  const inactive = disabled || loading;

  return (
    <View style={[styles.wrap, style]}>
      <View style={[styles.slab, { backgroundColor: palette.slab }]} />
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={label}
        accessibilityHint={accessibilityHint}
        accessibilityState={{ disabled: inactive, busy: loading }}
        disabled={inactive}
        onPress={onPress}
        style={({ pressed }) => [
          styles.face,
          { backgroundColor: palette.face },
          pressed && !inactive ? styles.pressed : null,
          disabled ? styles.disabled : null,
        ]}
      >
        {loading ? (
          <ActivityIndicator color={palette.text} />
        ) : icon ? (
          isIconName(icon) || GLYPH_TO_ICON[icon] ? (
            <Icon
              name={isIconName(icon) ? icon : GLYPH_TO_ICON[icon]}
              size={24}
              color={palette.icon}
              strokeWidth={2}
            />
          ) : (
            <Text style={[styles.icon, { color: palette.icon }]}>{icon}</Text>
          )
        ) : null}
        <Text
          numberOfLines={1}
          style={[
            styles.label,
            { color: palette.text },
            labelSize ? { fontSize: labelSize, lineHeight: labelSize + 8 } : null,
          ]}
        >
          {loading ? "處理緊…" : label}
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    height: layout.buttonHeight + layout.slab,
    justifyContent: "flex-start",
  },
  slab: {
    position: "absolute",
    left: 0,
    right: 0,
    top: layout.slab,
    height: layout.buttonHeight,
    borderRadius: layout.radius,
  },
  face: {
    height: layout.buttonHeight,
    borderRadius: layout.radius,
    paddingHorizontal: 18,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
  },
  pressed: {
    transform: [{ translateY: 4 }],
  },
  disabled: {
    opacity: 0.55,
  },
  icon: {
    fontFamily: fonts.display,
    fontSize: 22,
    lineHeight: 28,
  },
  label: {
    fontFamily: fonts.uiBold,
    fontSize: 20,
    lineHeight: 28,
    letterSpacing: 0.4,
  },
});
