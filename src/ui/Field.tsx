import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  View,
  type TextInputProps,
} from "react-native";

import { colors, fonts } from "../theme";

type Props = {
  label: string;
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  helper?: string;
  error?: string;
  keyboardType?: TextInputProps["keyboardType"];
  maxLength?: number;
  secureTextEntry?: boolean;
  autoFocus?: boolean;
  editable?: boolean;
  multiline?: boolean;
  autoCapitalize?: TextInputProps["autoCapitalize"];
  autoComplete?: TextInputProps["autoComplete"];
  letterSpacing?: number;
  returnKeyType?: TextInputProps["returnKeyType"];
  onSubmitEditing?: TextInputProps["onSubmitEditing"];
};

export function Field({
  label,
  value,
  onChangeText,
  placeholder,
  helper,
  error,
  keyboardType,
  maxLength,
  secureTextEntry,
  autoFocus,
  editable = true,
  multiline,
  autoCapitalize,
  autoComplete,
  letterSpacing,
  returnKeyType,
  onSubmitEditing,
}: Props) {
  const [focused, setFocused] = useState(false);

  return (
    <View style={styles.wrap}>
      <Text style={styles.label}>{label}</Text>
      <View
        style={[
          styles.box,
          focused ? styles.boxFocused : null,
          error ? styles.boxError : null,
          !editable ? styles.boxDisabled : null,
        ]}
      >
        <TextInput
          accessibilityLabel={label}
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={colors.sageDark}
          keyboardType={keyboardType}
          maxLength={maxLength}
          secureTextEntry={secureTextEntry}
          autoFocus={autoFocus}
          editable={editable}
          multiline={multiline}
          autoCapitalize={autoCapitalize}
          autoComplete={autoComplete}
          returnKeyType={returnKeyType}
          onSubmitEditing={onSubmitEditing}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          selectionColor={colors.accent}
          style={[
            styles.input,
            multiline ? styles.inputMultiline : null,
            letterSpacing ? { letterSpacing } : null,
            !editable ? styles.inputDisabled : null,
          ]}
        />
      </View>
      {error ? (
        <Text style={styles.error}>{error}</Text>
      ) : helper ? (
        <Text style={styles.helper}>{helper}</Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    gap: 8,
  },
  label: {
    fontFamily: fonts.uiBold,
    fontSize: 16,
    lineHeight: 22,
    color: colors.body,
  },
  box: {
    minHeight: 60,
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: colors.line,
    backgroundColor: colors.card,
    paddingHorizontal: 16,
    justifyContent: "center",
  },
  boxFocused: {
    borderColor: colors.ink,
  },
  boxError: {
    borderColor: colors.accent,
    backgroundColor: colors.dangerWash,
  },
  boxDisabled: {
    backgroundColor: colors.wash,
  },
  input: {
    fontFamily: fonts.ui,
    fontSize: 20,
    lineHeight: 28,
    color: colors.body,
    paddingVertical: 14,
  },
  inputMultiline: {
    minHeight: 104,
    textAlignVertical: "top",
  },
  inputDisabled: {
    color: colors.muted,
  },
  helper: {
    fontFamily: fonts.ui,
    fontSize: 16,
    lineHeight: 23,
    color: colors.muted,
  },
  error: {
    fontFamily: fonts.uiMedium,
    fontSize: 16,
    lineHeight: 23,
    color: colors.accent,
  },
});
