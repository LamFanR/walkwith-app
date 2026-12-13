import React from "react";
import {
  Pressable,
  StyleSheet,
  Text,
  View,
  type StyleProp,
  type ViewStyle,
} from "react-native";

import { colors, fonts, layout } from "../theme";

type Props = {
  title: string;
  subtitle?: string;
  icon?: string;
  right?: React.ReactNode;
  onPress?: () => void;
  selected?: boolean;
  last?: boolean;
  style?: StyleProp<ViewStyle>;
  accessibilityHint?: string;
};

export function Row({
  title,
  subtitle,
  icon,
  right,
  onPress,
  selected = false,
  last = false,
  style,
  accessibilityHint,
}: Props) {
  const content = (
    <View
      style={[
        styles.row,
        !last ? styles.divider : null,
        selected ? styles.selected : null,
        style,
      ]}
    >
      {icon ? (
        <View
          style={[styles.iconBox, selected ? styles.iconBoxSelected : null]}
        >
          <Text style={[styles.icon, selected ? styles.iconSelected : null]}>
            {icon}
          </Text>
        </View>
      ) : null}
      <View style={styles.copy}>
        <Text style={[styles.title, selected ? styles.titleSelected : null]}>
          {title}
        </Text>
        {subtitle ? (
          <Text style={styles.subtitle} numberOfLines={2}>
            {subtitle}
          </Text>
        ) : null}
      </View>
      {right !== undefined ? (
        <View style={styles.right}>{right}</View>
      ) : onPress ? (
        <Text style={styles.chevron}>›</Text>
      ) : null}
    </View>
  );

  if (!onPress) return content;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={subtitle ? `${title}，${subtitle}` : title}
      accessibilityHint={accessibilityHint}
      onPress={onPress}
      style={({ pressed }) => [pressed ? styles.pressed : null]}
    >
      {content}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    minHeight: layout.rowHeight,
    paddingHorizontal: 16,
    paddingVertical: 12,
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    backgroundColor: "transparent",
  },
  divider: {
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.line,
  },
  selected: {
    backgroundColor: colors.sage,
  },
  pressed: {
    opacity: 0.78,
  },
  iconBox: {
    width: 46,
    height: 46,
    borderRadius: 14,
    backgroundColor: colors.sage,
    alignItems: "center",
    justifyContent: "center",
  },
  iconBoxSelected: {
    backgroundColor: colors.ink,
  },
  icon: {
    fontFamily: fonts.display,
    fontSize: 21,
    lineHeight: 26,
    color: colors.ink,
  },
  iconSelected: {
    color: colors.paper,
  },
  copy: {
    flex: 1,
    gap: 2,
  },
  title: {
    fontFamily: fonts.uiMedium,
    fontSize: 18,
    lineHeight: 25,
    color: colors.body,
  },
  titleSelected: {
    color: colors.ink,
    fontFamily: fonts.uiBold,
  },
  subtitle: {
    fontFamily: fonts.ui,
    fontSize: 16,
    lineHeight: 23,
    color: colors.muted,
  },
  right: {
    alignItems: "flex-end",
    justifyContent: "center",
  },
  chevron: {
    fontFamily: fonts.ui,
    fontSize: 28,
    lineHeight: 30,
    color: colors.sageDark,
  },
});
