import React from "react";
import { StyleSheet, Text, View } from "react-native";

import { colors, fonts } from "../theme";

type Props = {
  rating: number;
  size?: number;
  reviews?: number;
  showValue?: boolean;
};

export function Stars({ rating, size = 18, reviews, showValue = true }: Props) {
  const safeRating = Number.isFinite(rating) ? rating : 0;
  const rounded = Math.round(safeRating);

  return (
    <View
      style={styles.row}
      accessibilityRole="text"
      accessibilityLabel={`5 星評分，${safeRating.toFixed(1)} 分`}
    >
      <View style={styles.stars}>
        {[0, 1, 2, 3, 4].map((index) => (
          <Text
            key={index}
            style={[
              styles.star,
              { fontSize: size, lineHeight: size + 4 },
              { color: index < rounded ? colors.accent : colors.starOff },
            ]}
          >
            ★
          </Text>
        ))}
      </View>
      {showValue ? (
        <Text style={styles.value}>{safeRating.toFixed(1)}</Text>
      ) : null}
      {typeof reviews === "number" ? (
        <Text style={styles.reviews}>（{reviews} 則）</Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    flexWrap: "wrap",
    gap: 6,
  },
  stars: {
    flexDirection: "row",
    alignItems: "center",
    gap: 1,
  },
  star: {
    color: colors.accent,
  },
  value: {
    fontFamily: fonts.uiBold,
    fontSize: 16,
    lineHeight: 22,
    color: colors.body,
  },
  reviews: {
    fontFamily: fonts.ui,
    fontSize: 16,
    lineHeight: 22,
    color: colors.muted,
  },
});
