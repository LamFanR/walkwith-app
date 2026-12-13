import React from "react";
import Svg, { Path } from "react-native-svg";

import { colors } from "../theme";

export type IconName =
  | "home" | "search" | "person" | "mic" | "calendar" | "clinic" | "body"
  | "car" | "check" | "clock" | "pin" | "chat" | "phone" | "wifi" | "coin"
  | "question" | "chevron" | "accessibility" | "family" | "assistant"
  | "notifications" | "escort" | "records" | "settings" | "arrow" | "filter"
  | "heart" | "cross" | "star" | "support" | "bookmark" | "voice";

type Props = { name: IconName; size?: number; color?: string; strokeWidth?: number };

const PATHS: Record<IconName, string> = {
  home: "M3 11 12 3 21 11 M5.5 9.5V21h13V9.5 M9 21v-6h6v6",
  search: "M10.5 3a7 7 0 1 1 0 14 7 7 0 0 1 0-14M15.5 15.5 21 21",
  person: "M12 3a4.2 4.2 0 1 1 0 8.4A4.2 4.2 0 0 1 12 3M4 21c0-4.8 3.6-7.2 8-7.2s8 2.4 8 7.2",
  mic: "M12 2.5a3.2 3.2 0 0 1 3.2 3.2v5.8a3.2 3.2 0 0 1-6.4 0V5.7A3.2 3.2 0 0 1 12 2.5ZM5.5 11v1.2a6.5 6.5 0 0 0 13 0V11M12 18.7v2.8M8.5 21.5h7",
  calendar: "M4 5h16v16H4zM8 3v4M16 3v4M4 9h16",
  clinic: "M3 9 12 3l9 6v12H3zM9 21v-7h6v7M12 6.5v5M9.5 9h5",
  body: "M12 2.6a2.2 2.2 0 1 1 0 4.4 2.2 2.2 0 0 1 0-4.4ZM12 7v7m0 0-3 7.5m3-7.5 3 7.5m-4.2-12L7.8 9m8.4 0L12 10.5",
  car: "M2.5 16.5V12l3-5.5h13l3 5.5v4.5M2.5 16.5h19M7 16.5v3.5m10-3.5V20M8 11.5h8M5 8h14",
  check: "M4 13l5.5 5.5L20 6",
  clock: "M12 3a9 9 0 1 1 0 18 9 9 0 0 1 0-18ZM12 7v5l4 2.5",
  pin: "M12 2.5A6.5 6.5 0 0 0 5.5 9C5.5 14 12 21.5 12 21.5S18.5 14 18.5 9A6.5 6.5 0 0 0 12 2.5Zm0 4a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5Z",
  chat: "M12 3.5A8.5 8.5 0 0 0 3.5 12c0 1.7.5 3.2 1.4 4.5L3.5 21l4.7-1.6A8.5 8.5 0 1 0 12 3.5Z",
  phone: "M6.5 3h3L11 8l-2.5 1.5c1 3.5 2.5 5 6 6L16 13l5 1.5v3c0 1.5-1.5 3-3 3C10 20.5 3.5 14 3.5 6c0-1.5 1.5-3 3-3Z",
  wifi: "M3 3l18 18M2.5 8.5a14 14 0 0 1 19 0M6 12.5a9.5 9.5 0 0 1 9 0M9.5 16.5a5 5 0 0 1 5 0M12 20v.5",
  coin: "M12 3a9 9 0 1 1 0 18 9 9 0 0 1 0-18Zm0 4v10m3-7a3 3 0 0 0-6 0c0 3 6 1 6 4a3 3 0 0 1-6 0",
  question: "M8 8.5a4 4 0 1 1 4 6.5V17m0 3.5v.5",
  chevron: "m9 4 8 8-8 8",
  accessibility: "M12 3a1.8 1.8 0 1 1 0 3.6A1.8 1.8 0 0 1 12 3ZM5 8h14M12 8v5m0 0-5 8m5-8 5 8m-8-7 3 2 5-2",
  family: "M8 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Zm8 0a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7ZM2 21v-2a6 6 0 0 1 12 0v2m-1-6a6 6 0 0 1 11 3v2",
  assistant: "M12 2.5 13.8 9 20 12l-6.2 3-1.8 6.5L10.2 15 4 12l6.2-3L12 2.5ZM19 2l.8 3 3.2 1.5L20 8l-1 3-.8-3L15 6.5 18.2 5 19 2Z",
  notifications: "M18 9a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9ZM10 21h4",
  escort: "M4 21v-3a8 8 0 0 1 16 0v3M12 3v9m0 0 5-3m-5 3L7 9M6 4l3-2m9 2-3-2",
  records: "M6 3h12v18H6zM9 8h6M9 12h6M9 16h6",
  settings: "M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Zm0-6v3m0 14v3M4.2 4.2l2.1 2.1m11.4 11.4 2.1 2.1M2 12h3m14 0h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1",
  arrow: "M4 12h16M14 6l6 6-6 6",
  filter: "M3 5h18l-7 8v6l-4-2v-4L3 5Z",
  heart: "M20.5 8.8c0 5-8.5 11-8.5 11s-8.5-6-8.5-11a4.5 4.5 0 0 1 8.5-2.1 4.5 4.5 0 0 1 8.5 2.1Z",
  cross: "M9.5 2.5h5v7h7v5h-7v7h-5v-7h-7v-5h7z",
  star: "m12 3 2.7 5.5 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9L12 3Z",
  support: "M3.5 12a8.5 8.5 0 1 1 17 0c0 3-2.5 4.5-5 4.5h-2v2H10v-2c-4.1-.5-6.5-2-6.5-4.5ZM9 21h6m-3-6V9",
  bookmark: "M6 3h12v18l-6-4-6 4z",
  voice: "M5 10v4m4-8v12m4-16v20m4-13v6m4-4v2",
};

export function WalkWithIcon({ name, size = 22, color = colors.body, strokeWidth = 1.75 }: Props) {
  return (
    <Svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      accessible={false}
      accessibilityElementsHidden
      importantForAccessibility="no"
    >
      <Path
        d={PATHS[name]}
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export const Icon = WalkWithIcon;
export function isIconName(value: string): value is IconName {
  return Object.prototype.hasOwnProperty.call(PATHS, value);
}
