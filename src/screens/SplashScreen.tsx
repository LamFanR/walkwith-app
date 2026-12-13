import React, { useEffect, useRef } from "react";
import { Animated, Easing, StyleSheet, Text, View } from "react-native";

import type { ScreenProps } from "../navigation";
import { colors, fonts } from "../theme";

export default function SplashScreen({ nav }: ScreenProps) {
  const spin = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const loop = Animated.loop(
      Animated.timing(spin, {
        toValue: 1,
        duration: 1200,
        easing: Easing.linear,
        useNativeDriver: true,
      })
    );
    loop.start();

    const timer = setTimeout(() => {
      nav.reset("Welcome");
    }, 1900);

    return () => {
      clearTimeout(timer);
      loop.stop();
    };
  }, [nav, spin]);

  const rotate = spin.interpolate({
    inputRange: [0, 1],
    outputRange: ["0deg", "360deg"],
  });

  return (
    <View style={styles.root}>
      <View pointerEvents="none" style={styles.watermarkWrap}>
        <Text style={styles.watermark}>同</Text>
      </View>

      <View style={styles.center}>
        <View style={styles.mark}>
          <Text style={styles.markText}>同</Text>
        </View>
        <Text style={styles.brand}>WalkWith</Text>
        <Text style={styles.brandZh}>同行</Text>
        <Text style={styles.tagline}>行路有人陪，睇病唔使慌</Text>

        <Animated.View style={[styles.ring, { transform: [{ rotate }] }]} />
        <Text style={styles.loading}>整理緊你嘅同行安排…</Text>
      </View>

      <Text style={styles.footer}>香港・基層醫療同行</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.ink,
    justifyContent: "center",
    overflow: "hidden",
  },
  watermarkWrap: {
    ...StyleSheet.absoluteFillObject,
    alignItems: "flex-end",
    justifyContent: "center",
    paddingRight: -50,
  },
  watermark: {
    fontFamily: fonts.display,
    fontSize: 340,
    lineHeight: 380,
    color: colors.watermark,
  },
  center: {
    alignItems: "center",
    paddingHorizontal: 32,
    marginTop: -20,
  },
  mark: {
    width: 104,
    height: 104,
    borderRadius: 34,
    borderWidth: 2,
    borderColor: "rgba(237, 234, 225, 0.34)",
    backgroundColor: "rgba(255, 255, 255, 0.04)",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 24,
  },
  markText: {
    fontFamily: fonts.display,
    fontSize: 52,
    lineHeight: 62,
    color: colors.paper,
  },
  brand: {
    fontFamily: fonts.uiBold,
    fontSize: 18,
    lineHeight: 24,
    letterSpacing: 4,
    color: colors.sage,
    textTransform: "uppercase",
  },
  brandZh: {
    fontFamily: fonts.display,
    fontSize: 52,
    lineHeight: 66,
    letterSpacing: 10,
    color: colors.paper,
    marginTop: 2,
  },
  tagline: {
    marginTop: 10,
    fontFamily: fonts.ui,
    fontSize: 17,
    lineHeight: 26,
    color: colors.headerMuted,
    textAlign: "center",
  },
  ring: {
    width: 42,
    height: 42,
    borderRadius: 21,
    borderWidth: 3,
    borderColor: "rgba(237, 234, 225, 0.22)",
    borderTopColor: colors.accent,
    marginTop: 54,
  },
  loading: {
    marginTop: 16,
    fontFamily: fonts.ui,
    fontSize: 16,
    lineHeight: 24,
    color: colors.headerMuted,
  },
  footer: {
    position: "absolute",
    bottom: 34,
    alignSelf: "center",
    fontFamily: fonts.ui,
    fontSize: 16,
    lineHeight: 24,
    color: "rgba(237, 234, 225, 0.5)",
    letterSpacing: 1,
  },
});
