import type { PaymentMethod, Practitioner } from "./api";

const numberFormat = (value: number) =>
  Math.round(value)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, ",");

export function formatMoney(value: number | null | undefined): string {
  if (value === null || value === undefined || Number.isNaN(Number(value))) {
    return "$0";
  }
  return `$${numberFormat(Number(value))}`;
}

export function formatFeeRange(min: number, max: number): string {
  const low = Number(min) || 0;
  const high = Number(max) || 0;
  if (high > low) return `$${numberFormat(low)}–${numberFormat(high)}`;
  return `$${numberFormat(low)}`;
}

export function toISODate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function addDays(days: number): Date {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return date;
}

export function formatDateZh(value: string | null | undefined): string {
  if (!value) return "未定";
  const datePart = value.slice(0, 10);
  const parts = datePart.split("-");
  if (parts.length !== 3) return value;
  const year = Number(parts[0]);
  const month = Number(parts[1]);
  const day = Number(parts[2]);
  if (!year || !month || !day) return value;
  return `${year}年${month}月${day}日`;
}

export function shortDateZh(value: string | null | undefined): string {
  if (!value) return "未定";
  const parts = value.slice(0, 10).split("-");
  if (parts.length !== 3) return value;
  return `${Number(parts[1])}月${Number(parts[2])}日`;
}

export function formatDateTime(value: string | null | undefined): string {
  if (!value) return "未定";
  const normalized = value.replace(" ", "T");
  const [datePart, timePart] = normalized.split("T");
  const date = formatDateZh(datePart);
  return timePart ? `${date} ${timePart.slice(0, 5)}` : date;
}

export function formatPhone(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  if (digits.length === 8) return `${digits.slice(0, 4)} ${digits.slice(4)}`;
  return phone;
}

export function accessSummary(practitioner: Practitioner): string {
  const items: string[] = [];
  const steps = practitioner.steps ?? "";
  if (!steps.includes("樓梯")) items.push("無樓梯");
  if (practitioner.ramp) items.push("斜板");
  if (practitioner.lift) items.push("升降機");
  if (practitioner.toilet) items.push("洗手間");
  return items.length ? items.join("・") : steps || "資料待更新";
}

export function accessFlags(practitioner: Practitioner) {
  const steps = practitioner.steps ?? "";
  return [
    {
      label: "門口",
      ok: !steps.includes("樓梯"),
      note: steps.includes("樓梯") ? "有樓梯" : "平坦入口",
    },
    {
      label: "斜板",
      ok: Boolean(practitioner.ramp),
      note: practitioner.ramp ? "有斜板" : "冇斜板",
    },
    {
      label: "升降機",
      ok: Boolean(practitioner.lift),
      note: practitioner.lift ? "有升降機" : "冇升降機",
    },
    {
      label: "洗手間",
      ok: Boolean(practitioner.toilet),
      note: practitioner.toilet ? "有洗手間" : "冇洗手間",
    },
  ];
}

export const PAYMENT_METHODS: Array<{
  key: PaymentMethod;
  label: string;
  icon: string;
}> = [
  { key: "octopus", label: "八達通", icon: "嘟" },
  { key: "cash", label: "現金", icon: "現" },
  { key: "card", label: "信用卡", icon: "卡" },
];

export function methodLabel(method: string): string {
  return (
    PAYMENT_METHODS.find((item) => item.key === method)?.label ?? "其他方式"
  );
}

export function greeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return "早晨";
  if (hour < 18) return "午安";
  return "晚上好";
}
