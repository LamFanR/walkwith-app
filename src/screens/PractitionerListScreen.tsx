import React, { useEffect, useMemo, useState } from "react";
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { api, messageOf, type Practitioner } from "../api";
import { accessSummary, formatFeeRange } from "../format";
import type { ScreenProps } from "../navigation";
import { colors, fonts } from "../theme";
import {
  Btn,
  Card,
  Chip,
  EmptyNote,
  ErrorNote,
  Header,
  SectionTitle,
  Stars,
  TabBar,
} from "../ui";

type SortKey = "recommended" | "cheap" | "near";

const sortOptions: Array<{ key: SortKey; label: string }> = [
  { key: "recommended", label: "最啱你" },
  { key: "cheap", label: "平啲先" },
  { key: "near", label: "近啲先" },
];

export default function PractitionerListScreen({
  nav,
  params,
  settings,
}: ScreenProps) {
  const route = params as { bodyPart?: string; district?: string };
  const [all, setAll] = useState<Practitioner[] | null>(null);
  const [error, setError] = useState("");
  const [district, setDistrict] = useState<string>("全部");
  const [accessOnly, setAccessOnly] = useState(false);
  const [sort, setSort] = useState<SortKey>("recommended");

  const load = () => {
    setError("");
    setAll(null);
    api
      .practitioners()
      .then(setAll)
      .catch((err) => setError(messageOf(err)));
  };

  useEffect(load, []);

  const districts = useMemo(() => {
    const set = new Set<string>();
    (all ?? []).forEach((item) => {
      if (item.district) set.add(item.district);
    });
    return ["全部", ...Array.from(set)];
  }, [all]);

  const list = useMemo(() => {
    let rows = all ?? [];
    if (district !== "全部") {
      rows = rows.filter((item) => item.district === district);
    }
    if (accessOnly) {
      rows = rows.filter((item) => Boolean(item.ramp) || Boolean(item.lift));
    }
    const sorted = [...rows];
    if (sort === "cheap") {
      sorted.sort((a, b) => a.fee_min - b.fee_min);
    } else if (sort === "near") {
      sorted.sort((a, b) => a.minutes_walk - b.minutes_walk);
    } else {
      sorted.sort((a, b) => b.rating - a.rating);
    }
    return sorted;
  }, [all, district, accessOnly, sort]);

  return (
    <View style={styles.page}>
      <Header
        title="今日有位"
        subtitle={
          route.bodyPart
            ? `按「${route.bodyPart}」同你嘅路程排好。`
            : "按你嘅情況同路程排好。"
        }
        glyph="醫"
        right={
          nav.canGoBack ? (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="返回"
              onPress={() => nav.back()}
              style={styles.backPill}
            >
              <Text style={styles.backText}>←</Text>
            </Pressable>
          ) : null
        }
        big={settings.bigText}
      />

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <SectionTitle right={<Text style={styles.count}>{list.length} 位</Text>}>
          地區
        </SectionTitle>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chips}
        >
          {districts.map((item) => (
            <Chip
              key={item}
              label={item}
              active={district === item}
              onPress={() => setDistrict(item)}
            />
          ))}
        </ScrollView>

        <View style={styles.chips}>
          <Chip
            label="要有斜板／升降機"
            icon="♿"
            active={accessOnly}
            onPress={() => setAccessOnly((value) => !value)}
          />
        </View>

        <SectionTitle>排序</SectionTitle>
        <View style={styles.chips}>
          {sortOptions.map((item) => (
            <Chip
              key={item.key}
              label={item.label}
              active={sort === item.key}
              onPress={() => setSort(item.key)}
            />
          ))}
        </View>

        {error ? <ErrorNote message={error} /> : null}
        {error ? <Btn label="再試一次" icon="↻" variant="ghost" onPress={load} /> : null}
        {!all && !error ? (
          <View style={styles.loading}>
            <ActivityIndicator color={colors.accent} />
            <Text style={styles.loadingText}>搵緊合適嘅醫師…</Text>
          </View>
        ) : null}

        {all && list.length === 0 ? (
          <EmptyNote
            icon="醫"
            title="呢個組合暫時冇醫師"
            message="試下揀「全部」地區，或者熄咗斜板篩選。"
          />
        ) : null}

        {list.map((item) => (
          <Card
            key={item.id}
            style={styles.card}
            onPress={() => nav.go("PractitionerDetail", { id: item.id })}
            accessibilityLabel={`${item.name}，${formatFeeRange(item.fee_min, item.fee_max)}`}
            accessibilityHint="撳一下睇醫師詳情"
          >
            <View style={styles.cardTop}>
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>{item.name.slice(0, 1)}</Text>
              </View>
              <View style={styles.cardHead}>
                <Text style={styles.name}>{item.name}</Text>
                <Text style={styles.reg}>註冊中醫 {item.reg_no}</Text>
                <Text style={styles.district}>
                  {item.district}・行 {item.minutes_walk} 分鐘
                </Text>
              </View>
              <Text style={styles.chevron}>›</Text>
            </View>

            <View style={styles.priceRow}>
              <Text style={styles.price}>
                {formatFeeRange(item.fee_min, item.fee_max)}
              </Text>
              <Text style={styles.priceNote}>診金・藥費另計</Text>
            </View>

            <Text style={styles.services}>{item.services}</Text>

            <View style={styles.accessRow}>
              {accessSummary(item)
                .split("・")
                .map((label) => (
                  <View key={label} style={styles.accessTag}>
                    <Text style={styles.accessText}>{label}</Text>
                  </View>
                ))}
            </View>

            <View style={styles.ratingRow}>
              <Stars rating={item.rating} reviews={item.reviews} size={17} />
            </View>
          </Card>
        ))}

        <Text style={styles.footer}>
          價錢由醫師提供，實際收費以診所為準。
        </Text>
      </ScrollView>

      <TabBar active="doctors" onNavigate={nav.tab} />
    </View>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: colors.paper,
  },
  content: {
    padding: 20,
    paddingBottom: 28,
    gap: 12,
  },
  backPill: {
    width: 46,
    height: 46,
    borderRadius: 23,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.22)",
    backgroundColor: "rgba(255,255,255,0.07)",
    alignItems: "center",
    justifyContent: "center",
  },
  backText: {
    fontFamily: fonts.ui,
    fontSize: 24,
    lineHeight: 28,
    color: colors.paper,
  },
  count: {
    fontFamily: fonts.uiMedium,
    fontSize: 16,
    lineHeight: 22,
    color: colors.muted,
  },
  chips: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  loading: {
    minHeight: 110,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
  },
  loadingText: {
    fontFamily: fonts.ui,
    fontSize: 17,
    lineHeight: 25,
    color: colors.muted,
  },
  card: {
    padding: 18,
    gap: 12,
  },
  cardTop: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 12,
  },
  avatar: {
    width: 54,
    height: 54,
    borderRadius: 18,
    backgroundColor: colors.ink,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: {
    fontFamily: fonts.display,
    fontSize: 26,
    lineHeight: 32,
    color: colors.paper,
  },
  cardHead: {
    flex: 1,
    gap: 2,
  },
  name: {
    fontFamily: fonts.display,
    fontSize: 24,
    lineHeight: 32,
    color: colors.body,
  },
  reg: {
    fontFamily: fonts.ui,
    fontSize: 16,
    lineHeight: 23,
    color: colors.muted,
    letterSpacing: 0.4,
  },
  district: {
    fontFamily: fonts.ui,
    fontSize: 16,
    lineHeight: 23,
    color: colors.muted,
  },
  chevron: {
    fontFamily: fonts.ui,
    fontSize: 28,
    lineHeight: 30,
    color: colors.sageDark,
  },
  priceRow: {
    flexDirection: "row",
    alignItems: "baseline",
    gap: 10,
  },
  price: {
    fontFamily: fonts.uiBold,
    fontSize: 26,
    lineHeight: 32,
    color: colors.accent,
  },
  priceNote: {
    fontFamily: fonts.ui,
    fontSize: 16,
    lineHeight: 22,
    color: colors.muted,
  },
  services: {
    fontFamily: fonts.uiMedium,
    fontSize: 17,
    lineHeight: 25,
    color: colors.body,
  },
  accessRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 7,
  },
  accessTag: {
    borderRadius: 10,
    backgroundColor: colors.sage,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  accessText: {
    fontFamily: fonts.uiMedium,
    fontSize: 16,
    lineHeight: 21,
    color: colors.ink,
  },
  ratingRow: {
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.line,
    paddingTop: 10,
  },
  footer: {
    fontFamily: fonts.ui,
    fontSize: 16,
    lineHeight: 24,
    color: colors.muted,
    textAlign: "center",
    marginTop: 4,
  },
});
