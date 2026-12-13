import React from "react";
import { ActivityIndicator, StyleSheet, Text, View } from "react-native";

import { colors, fonts } from "../theme";

export function ErrorNote({ message }: { message: string }) {
  return (
    <View style={styles.errorBox} accessibilityRole="alert">
      <View style={styles.errorMark}>
        <Text style={styles.errorMarkText}>!</Text>
      </View>
      <Text style={styles.errorText}>{message}</Text>
    </View>
  );
}

export function LoadingNote({ label = "載入緊…" }: { label?: string }) {
  return (
    <View style={styles.loadingBox}>
      <ActivityIndicator color={colors.accent} />
      <Text style={styles.loadingText}>{label}</Text>
    </View>
  );
}

export function EmptyNote({
  icon = "空",
  title,
  message,
}: {
  icon?: string;
  title: string;
  message?: string;
}) {
  return (
    <View style={styles.emptyBox}>
      <View style={styles.emptyIcon}>
        <Text style={styles.emptyIconText}>{icon}</Text>
      </View>
      <Text style={styles.emptyTitle}>{title}</Text>
      {message ? <Text style={styles.emptyMessage}>{message}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  errorBox: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 12,
    backgroundColor: colors.dangerWash,
    borderRadius: 16,
    borderLeftWidth: 4,
    borderLeftColor: colors.accent,
    padding: 16,
  },
  errorMark: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: colors.accent,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 1,
  },
  errorMarkText: {
    fontFamily: fonts.uiBold,
    fontSize: 16,
    lineHeight: 20,
    color: colors.paper,
  },
  errorText: {
    flex: 1,
    fontFamily: fonts.uiMedium,
    fontSize: 16,
    lineHeight: 24,
    color: colors.accentDark,
  },
  loadingBox: {
    minHeight: 90,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
    backgroundColor: colors.card,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: colors.line,
    padding: 20,
  },
  loadingText: {
    fontFamily: fonts.ui,
    fontSize: 17,
    lineHeight: 25,
    color: colors.muted,
  },
  emptyBox: {
    alignItems: "center",
    backgroundColor: colors.card,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.line,
    paddingHorizontal: 24,
    paddingVertical: 32,
    gap: 10,
  },
  emptyIcon: {
    width: 58,
    height: 58,
    borderRadius: 20,
    backgroundColor: colors.sage,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 4,
  },
  emptyIconText: {
    fontFamily: fonts.display,
    fontSize: 26,
    lineHeight: 32,
    color: colors.ink,
  },
  emptyTitle: {
    fontFamily: fonts.uiBold,
    fontSize: 19,
    lineHeight: 27,
    color: colors.body,
    textAlign: "center",
  },
  emptyMessage: {
    fontFamily: fonts.ui,
    fontSize: 16,
    lineHeight: 24,
    color: colors.muted,
    textAlign: "center",
  },
});
