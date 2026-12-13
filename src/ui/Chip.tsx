import React from "react";
import {
  Pressable,
  StyleSheet,
  Text,
  View,
  type StyleProp,
  type ViewStyle,
} from "react-native";

import { colors, fonts } from "../theme";

type Props = {
  label: string;
  active?: boolean;
  onPress?: () => void;
  icon?: string;
  style?: StyleProp<ViewStyle>;
  disabled?: boolean;
};

export function Chip({
  label,
  active = false,
  onPress,
  icon,
  style,
  disabled = false,
}: Props) {
  const content = (
    <View
      style={[
        styles.chip,
        active ? styles.active : null,
        disabled ? styles.disabled : null,
        style,
      ]}
    >
      {icon ? (
        <Text style={[styles.icon, active ? styles.textActive : null]}>
          {icon}
        </Text>
      ) : null}
      <Text style={[styles.text, active ? styles.textActive : null]}>
        {label}
      </Text>
      {active ? <Text style={styles.check}>✓</Text> : null}
    </View>
  );

  if (!onPress) return content;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ selected: active, disabled }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [pressed ? styles.pressed : null]}
    >
      {content}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: {
    minHeight: 46,
    paddingHorizontal: 16,
    borderRadius: 23,
    borderWidth: 1,
    borderColor: colors.lineStrong,
    backgroundColor: colors.card,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 7,
  },
  active: {
    backgroundColor: colors.ink,
    borderColor: colors.ink,
  },
  disabled: {
    opacity: 0.45,
  },
  pressed: {
    opacity: 0.75,
  },
  icon: {
    fontFamily: fonts.display,
    fontSize: 16,
    lineHeight: 20,
    color: colors.muted,
  },
  text: {
    fontFamily: fonts.uiMedium,
    fontSize: 16,
    lineHeight: 22,
    color: colors.body,
  },
  textActive: {
    color: colors.paper,
    fontFamily: fonts.uiBold,
  },
  check: {
    fontFamily: fonts.uiBold,
    fontSize: 16,
    lineHeight: 20,
    color: colors.sage,
  },
});
