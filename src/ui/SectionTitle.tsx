import React from "react";
import { StyleSheet, Text, View } from "react-native";

import { colors, fonts } from "../theme";

type Props = {
  children: string;
  right?: React.ReactNode;
};

export function SectionTitle({ children, right }: Props) {
  return (
    <View style={styles.row}>
      <View style={styles.mark} />
      <Text style={styles.text}>{children}</Text>
      {right ? <View style={styles.right}>{right}</View> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginTop: 8,
  },
  mark: {
    width: 5,
    height: 20,
    borderRadius: 3,
    backgroundColor: colors.accent,
  },
  text: {
    flex: 1,
    fontFamily: fonts.uiBold,
    fontSize: 17,
    lineHeight: 24,
    color: colors.body,
    letterSpacing: 0.3,
  },
  right: {
    alignItems: "flex-end",
  },
});
