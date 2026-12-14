/**
 * Self-contained local WalkWith v4 API for standalone prototype APK.
 * Includes full Elder Core, Escort (H1–H4), Family Edition (FM1–FM5),
 * WhatsApp Help (E1–E6), AI Assistant & Quick Call (AI1–AI3), and Notifications.
 */

export const API_BASE = "local://walkwith-v4";

export type PaymentMethod = "octopus" | "cash" | "card" | "voucher";

export type User = {
  id: number;
  phone: string;
  name: string | null;
  verified: number;
};

type UserRecord = User & {
  age: number | null;
  district: string | null;
  mobility: string | null;
  code: string;
  created_at: string;
};

export type Practitioner = {
  id: number;
  name: string;
  reg_no: string;
  district: string;
  address: string;
  fee_min: number;
  fee_max: number;
  services: string;
  languages: string;
  steps: string;
  ramp: number;
  lift: number;
  toilet: number;
  rating: number;
  reviews: number;
  minutes_walk: number;
  gender?: "女醫師" | "男醫師";
  voucher?: boolean;
};

export type Booking = {
  id: number;
  user_id: number;
  practitioner_id: number;
  date: string | null;
  time: string | null;
  need_ramp: number;
  status: string;
  plate: string;
  driver: string;
  eta: string;
  created_at: string;
};

export type Payment = {
  id: number;
  user_id: number;
  booking_id: number | null;
  consult_fee: number;
  medicine_fee: number;
  ride_fee: number;
  total: number;
  method: string;
  receipt_no: string;
  paid_at: string;
};

export type Visit = {
  id: number;
  user_id: number;
  practitioner_id: number;
  date: string;
  diagnosis: string;
  consult_fee: number;
  medicine_fee: number;
  advice: string;
  practitioner_name: string | null;
};

export type FamilyMember = {
  id: number;
  user_id: number;
  name: string;
  relation: string;
  role: string;
  paired: number;
  pair_code: string;
};

export type Escort = {
  id: number;
  name: string;
  title: string;
  experience: string;
  skills: string;
  rating: number;
  reviews: number;
  hourlyRate: number;
  district: string;
  badge: string;
};

export type EscortBooking = {
  id: number;
  escortId: number;
  escortName: string;
  escortTitle: string;
  serviceType: string;
  clinicName: string;
  date: string;
  time: string;
  hours: number;
  fee: number;
  status: "active" | "confirmed" | "completed";
  location: string;
  etaHome: string;
};

export type TrackStep = {
  time: string;
  label: string;
  state: "done" | "current" | "upcoming";
};

export type HelpAlert = {
  id: number;
  step: string;
  time: string;
  location: string;
  detail: string;
  resolved: boolean;
};

export type NotificationItem = {
  id: number;
  title: string;
  body: string;
  time: string;
  unread: boolean;
  tone: "gold" | "green" | "red";
};

export type AuthResult = {
  token: string;
  user: User;
};

export class ApiError extends Error {
  status?: number;

  constructor(message: string, status?: number) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

export function messageOf(
  error: unknown,
  fallback = "發生錯誤，請再試一次。"
): string {
  return error instanceof Error && error.message ? error.message : fallback;
}

// ---------------- Local in-memory store (seeded for v4) ----------------

const practitionersStore: Practitioner[] = [
  {
    id: 1,
    name: "陳惠貞 醫師",
    reg_no: "004812",
    district: "九龍城",
    address: "九龍城賈炳達道 12 號",
    fee_min: 200,
    fee_max: 300,
    services: "針灸・內科",
    languages: "廣東話",
    steps: "無樓梯，門口平坦，可以扶",
    ramp: 0,
    lift: 1,
    toilet: 1,
    rating: 4.8,
    reviews: 12,
    minutes_walk: 5,
    gender: "女醫師",
    voucher: true,
  },
  {
    id: 2,
    name: "林國華 醫師",
    reg_no: "009233",
    district: "黃大仙",
    address: "黃大仙下邨 龍華街 8 號",
    fee_min: 180,
    fee_max: 250,
    services: "跌打・內科",
    languages: "廣東話",
    steps: "無樓梯，有斜板",
    ramp: 1,
    lift: 1,
    toilet: 1,
    rating: 4.6,
    reviews: 8,
    minutes_walk: 8,
    gender: "男醫師",
    voucher: true,
  },
  {
    id: 3,
    name: "黃志强 醫師",
    reg_no: "011207",
    district: "深水埗",
    address: "深水埗北河街 45 號 2 樓",
    fee_min: 150,
    fee_max: 220,
    services: "內科・調理",
    languages: "廣東話・普通話",
    steps: "有樓梯（2 級），門口窄",
    ramp: 0,
    lift: 0,
    toilet: 0,
    rating: 4.4,
    reviews: 5,
    minutes_walk: 3,
    gender: "男醫師",
    voucher: false,
  },
];

const escortsStore: Escort[] = [
  {
    id: 1,
    name: "李姑娘・保健員",
    title: "註冊保健員・6 年陪診經驗",
    experience: "上次陪診 5★ 好評・熟九龍城診所",
    skills: "懂廣東話・識推輪椅・有耐性",
    rating: 4.9,
    reviews: 46,
    hourlyRate: 140,
    district: "九龍城",
    badge: "穿著「同行」反光背心・帶齊工作證",
  },
  {
    id: 2,
    name: "張姑娘・登記護士",
    title: "登記護士・8 年長者照護經驗",
    experience: "熟悉中醫覆診流程・細心記醫囑",
    skills: "懂廣東話・普通話・熟悉藥物管理",
    rating: 4.8,
    reviews: 31,
    hourlyRate: 160,
    district: "黃大仙",
    badge: "實名核驗・醫院及診所陪診經驗",
  },
  {
    id: 3,
    name: "陳先生・陪診員",
    title: "專業陪診員・4 年經驗",
    experience: "擅長輪椅及無障礙斜板上落車",
    skills: "懂廣東話・體力好・準時有禮",
    rating: 4.7,
    reviews: 19,
    hourlyRate: 130,
    district: "九龍城",
    badge: "急救證書・無障礙車接送協作",
  },
];

let activeEscortBooking: EscortBooking = {
  id: 1,
  escortId: 1,
  escortName: "李姑娘",
  escortTitle: "註冊保健員",
  serviceType: "上門接送・陪睇症",
  clinicName: "陳惠貞醫師診所（賈炳達道）",
  date: "今日",
  time: "2:30",
  hours: 2,
  fee: 280,
  status: "active",
  location: "陳惠貞醫師診所（賈炳達道）",
  etaHome: "16:00 送容姨返九龍城",
};

const trackTimelineStore: TrackStep[] = [
  { time: "13:50", label: "屋企樓下接咗容姨", state: "done" },
  { time: "14:15", label: "到達陳惠貞醫師診所", state: "done" },
  { time: "14:30", label: "陪緊容姨入診室睇症", state: "current" },
  { time: "15:30", label: "幫手攞藥及叫無障礙車", state: "upcoming" },
  { time: "16:00", label: "安全送返屋企並發報告", state: "upcoming" },
];

const helpAlertsStore: HelpAlert[] = [
  {
    id: 1,
    step: "叫唔到車",
    time: "今日 13:35",
    location: "九龍城啟晴邨（屋企樓下）",
    detail: "容姨出門前唔識揀無障礙車時間",
    resolved: false,
  },
];

const notificationsStore: NotificationItem[] = [
  {
    id: 1,
    title: "李姑娘已陪容姨到達診所",
    body: "14:15 安全到達九龍城賈炳達道 12 號，正在候診中。",
    time: "15 分鐘前",
    unread: true,
    tone: "green",
  },
  {
    id: 2,
    title: "無障礙車預約提醒",
    body: "回程預計 15:30 幫手叫車，已備註需要平地入口。",
    time: "1 小時前",
    unread: true,
    tone: "gold",
  },
  {
    id: 3,
    title: "聽日覆診及食藥提醒",
    body: "飯後半小時溫水服藥，少上樓梯多熱敷。",
    time: "今日 09:00",
    unread: true,
    tone: "red",
  },
];

const usersStore: UserRecord[] = [
  {
    id: 1,
    phone: "91234567",
    name: "容姨",
    age: 68,
    district: "九龍城",
    mobility: "膝關節勞損",
    code: "123456",
    verified: 1,
    created_at: "2026-10-01 09:00:00",
  },
];

const bookingsStore: Booking[] = [];
const paymentsStore: Payment[] = [];
const familyStore: FamilyMember[] = [
  {
    id: 1,
    user_id: 1,
    name: "陳美玲",
    relation: "阿女",
    role: "can_manage",
    paired: 1,
    pair_code: "6842",
  },
];

const visitsStore: Array<Omit<Visit, "practitioner_name">> = [
  {
    id: 1,
    user_id: 1,
    practitioner_id: 1,
    date: "2026-10-08",
    diagnosis: "膝關節勞損",
    consult_fee: 200,
    medicine_fee: 120,
    advice: "少上樓梯，多熱敷，已配 5 日中藥，李姑娘已分好早晚份量。",
  },
  {
    id: 2,
    user_id: 1,
    practitioner_id: 1,
    date: "2026-09-24",
    diagnosis: "膝痛針灸覆診",
    consult_fee: 200,
    medicine_fee: 100,
    advice: "關節腫脹有改善，繼續每日暖敷 15 分鐘。",
  },
  {
    id: 3,
    user_id: 1,
    practitioner_id: 2,
    date: "2026-09-10",
    diagnosis: "腰背痠痛調理",
    consult_fee: 180,
    medicine_fee: 90,
    advice: "避免提重物，早睡養氣血。",
  },
];

let nextUserId = 2;
let nextBookingId = 1;
let nextPaymentId = 1;
let nextVisitId = 4;
let nextFamilyId = 2;
let nextHelpId = 2;
let nextNotifId = 4;
let nextEscortBookingId = 2;

function parseUserId(token: string | undefined): number {
  return Number(String(token || "").replace(/^u/, "")) || 1;
}

function nowSqlite(): string {
  return new Date().toISOString().replace("T", " ").slice(0, 19);
}

function nowHHMM(): string {
  const d = new Date();
  const hh = String(d.getHours()).padStart(2, "0");
  const mm = String(d.getMinutes()).padStart(2, "0");
  return `今日 ${hh}:${mm}`;
}

export const DEMO_USER: User = {
  id: 1,
  phone: "91234567",
  name: "容姨",
  verified: 1,
};

// ---------------- Local API implementation ----------------

export const api = {
  async sendCode(phone: string) {
    const cleaned = String(phone || "").replace(/\D/g, "");
    if (cleaned.length < 6) {
      throw new ApiError("電話號碼唔正確", 400);
    }
    const code = String(Math.floor(100000 + Math.random() * 900000));
    const existing = usersStore.find((u) => u.phone === cleaned);
    if (existing) {
      existing.code = code;
      existing.verified = 0;
    } else {
      usersStore.push({
        id: nextUserId++,
        phone: cleaned,
        name: "容姨",
        age: 68,
        district: "九龍城",
        mobility: "膝關節勞損",
        code,
        verified: 0,
        created_at: nowSqlite(),
      });
    }
    return { sent: true, demoCode: code, phone: cleaned };
  },

  async verify(phone: string, code: string): Promise<AuthResult> {
    const cleaned = String(phone || "").replace(/\D/g, "");
    const user = usersStore.find(
      (u) => u.phone === cleaned && u.code === String(code || "")
    );
    if (!user) {
      throw new ApiError("驗證碼唔啱", 401);
    }
    user.verified = 1;
    return {
      token: `u${user.id}`,
      user: {
        id: user.id,
        phone: user.phone,
        name: user.name,
        verified: 1,
      },
    };
  },

  async saveProfile(input: {
    token: string;
    name: string;
    age?: number;
    district?: string;
    mobility?: string;
  }) {
    const id = parseUserId(input.token);
    const user = usersStore.find((u) => u.id === id);
    if (user) {
      user.name = input.name ?? null;
      user.age = input.age ?? null;
      user.district = input.district ?? null;
      user.mobility = input.mobility ?? null;
    }
    return { saved: true };
  },

  async practitioners(filters?: {
    district?: string;
    feeMax?: number;
    access?: string;
    lang?: string;
  }): Promise<Practitioner[]> {
    let list = [...practitionersStore];
    if (filters?.district) {
      list = list.filter((p) => p.district === filters.district);
    }
    if (filters?.feeMax !== undefined) {
      const max = Number(filters.feeMax);
      list = list.filter((p) => p.fee_min <= max);
    }
    if (filters?.access === "steps") {
      list = list.filter((p) => p.steps.includes("無樓梯"));
    }
    if (filters?.access === "ramp") {
      list = list.filter((p) => p.ramp === 1);
    }
    if (filters?.lang) {
      list = list.filter((p) => p.languages.includes(filters.lang!));
    }
    list.sort((a, b) => b.rating - a.rating);
    return list;
  },

  async practitioner(id: number): Promise<Practitioner> {
    const row = practitionersStore.find((p) => p.id === Number(id));
    if (!row) {
      throw new ApiError("搵唔到醫師", 404);
    }
    return { ...row };
  },

  async createBooking(input: {
    token: string;
    practitionerId: number;
    date: string;
    time: string;
    needRamp: boolean;
  }): Promise<Booking> {
    const userId = parseUserId(input.token);
    if (!input.practitionerId) {
      throw new ApiError("資料唔齊", 400);
    }
    const plate = "AB " + String(Math.floor(1000 + Math.random() * 9000));
    const booking: Booking = {
      id: nextBookingId++,
      user_id: userId,
      practitioner_id: Number(input.practitionerId),
      date: input.date ?? null,
      time: input.time ?? null,
      need_ramp: input.needRamp ? 1 : 0,
      status: "on_the_way",
      plate,
      driver: "陳先生",
      eta: "3 分鐘後到",
      created_at: nowSqlite(),
    };
    bookingsStore.push(booking);
    return { ...booking };
  },

  async booking(id: number): Promise<Booking> {
    const row = bookingsStore.find((b) => b.id === Number(id));
    if (!row) {
      throw new ApiError("搵唔到行程", 404);
    }
    return { ...row };
  },

  async setBookingStatus(id: number, status: string) {
    const row = bookingsStore.find((b) => b.id === Number(id));
    if (row) {
      row.status = String(status);
    }
    return { updated: true };
  },

  async createPayment(input: {
    token: string;
    bookingId?: number;
    consultFee: number;
    medicineFee: number;
    rideFee: number;
    method: PaymentMethod;
  }): Promise<Payment> {
    const userId = parseUserId(input.token);
    const consultFee = Number(input.consultFee || 0);
    const medicineFee = Number(input.medicineFee || 0);
    const rideFee = Number(input.rideFee || 0);
    const total = consultFee + medicineFee + rideFee;
    const receiptNo =
      "WW-" +
      new Date().toISOString().slice(0, 10).replace(/-/g, "") +
      "-" +
      String(Math.floor(10 + Math.random() * 89));

    const payment: Payment = {
      id: nextPaymentId++,
      user_id: userId,
      booking_id: Number(input.bookingId) || null,
      consult_fee: consultFee,
      medicine_fee: medicineFee,
      ride_fee: rideFee,
      total,
      method: String(input.method || "octopus"),
      receipt_no: receiptNo,
      paid_at: nowSqlite(),
    };
    paymentsStore.push(payment);

    const booking = payment.booking_id
      ? bookingsStore.find((b) => b.id === payment.booking_id)
      : undefined;
    visitsStore.unshift({
      id: nextVisitId++,
      user_id: userId,
      practitioner_id: booking?.practitioner_id ?? 1,
      date: booking?.date || new Date().toISOString().slice(0, 10),
      diagnosis: "中醫覆診及調理",
      consult_fee: consultFee,
      medicine_fee: medicineFee,
      advice: "按時服藥，多休息，如有不適隨時覆診。",
    });

    notificationsStore.unshift({
      id: nextNotifId++,
      title: `已付款 $${total}（收據 ${receiptNo}）`,
      body: "收據同醫囑已自動同步俾阿女・陳美玲。",
      time: "啱啱",
      unread: true,
      tone: "green",
    });

    return { ...payment };
  },

  async payments(token: string): Promise<Payment[]> {
    const userId = parseUserId(token);
    return paymentsStore
      .filter((p) => p.user_id === userId)
      .sort((a, b) => b.id - a.id)
      .map((p) => ({ ...p }));
  },

  async visits(token: string): Promise<Visit[]> {
    const userId = parseUserId(token);
    return visitsStore
      .filter((v) => v.user_id === userId || userId === 1)
      .sort((a, b) => b.date.localeCompare(a.date))
      .map((v) => {
        const practitioner = practitionersStore.find(
          (p) => p.id === v.practitioner_id
        );
        return {
          ...v,
          practitioner_name: practitioner ? practitioner.name : null,
        };
      });
  },

  async family(token: string): Promise<FamilyMember[]> {
    const userId = parseUserId(token);
    return familyStore
      .filter((m) => m.user_id === userId || userId === 1)
      .map((m) => ({ ...m }));
  },

  async pairFamily(input: {
    token: string;
    name: string;
    relation: string;
    role: string;
  }): Promise<FamilyMember> {
    const userId = parseUserId(input.token);
    const code = String(Math.floor(1000 + Math.random() * 9000));
    const member: FamilyMember = {
      id: nextFamilyId++,
      user_id: userId,
      name: input.name ?? "屋企人",
      relation: input.relation ?? "家人",
      role: input.role ?? "can_view",
      paired: 0,
      pair_code: code,
    };
    familyStore.push(member);
    return { ...member };
  },

  async claimFamily(_token: string, pairCode: string) {
    const row = familyStore.find(
      (m) => m.pair_code === String(pairCode || "") && m.paired === 0
    );
    if (!row) {
      throw new ApiError("配對碼唔啱或已用過", 404);
    }
    row.paired = 1;
    return { paired: true };
  },

  // ---------------- v4 Escort APIs ----------------

  async escorts(): Promise<Escort[]> {
    return escortsStore.map((e) => ({ ...e }));
  },

  async activeEscort(): Promise<EscortBooking> {
    return { ...activeEscortBooking };
  },

  async bookEscort(input: {
    escortId: number;
    serviceType: string;
    date: string;
    time: string;
    hours?: number;
  }): Promise<EscortBooking> {
    const escort =
      escortsStore.find((e) => e.id === input.escortId) ?? escortsStore[0];
    const hours = input.hours ?? 2;
    activeEscortBooking = {
      id: nextEscortBookingId++,
      escortId: escort.id,
      escortName: escort.name.split("・")[0],
      escortTitle: escort.title.split("・")[0],
      serviceType: input.serviceType,
      clinicName: "陳惠貞醫師診所（賈炳達道）",
      date: input.date,
      time: input.time,
      hours,
      fee: escort.hourlyRate * hours,
      status: "active",
      location: "陳惠貞醫師診所（賈炳達道）",
      etaHome: "16:00 送容姨返九龍城",
    };
    notificationsStore.unshift({
      id: nextNotifId++,
      title: `已確認陪診：${activeEscortBooking.escortName}`,
      body: `${input.date} ${input.time}・${input.serviceType}，已自動通知阿女。`,
      time: "啱啱",
      unread: true,
      tone: "green",
    });
    return { ...activeEscortBooking };
  },

  // ---------------- v4 Family Tracking & Help Inbox ----------------

  async trackTimeline(): Promise<TrackStep[]> {
    return trackTimelineStore.map((s) => ({ ...s }));
  },

  async helpAlerts(): Promise<HelpAlert[]> {
    return helpAlertsStore.map((a) => ({ ...a }));
  },

  async resolveHelpAlert(id: number) {
    const item = helpAlertsStore.find((a) => a.id === id);
    if (item) item.resolved = true;
    return { resolved: true };
  },

  async help(input: {
    token: string;
    step: string;
    contact: string;
    message: string;
  }) {
    const id = nextHelpId++;
    helpAlertsStore.unshift({
      id,
      step: input.step || "需要協助",
      time: nowHHMM(),
      location: "九龍城啟晴邨",
      detail: input.message || `容姨喺「${input.step}」撳咗求助掣，請遙距協助。`,
      resolved: false,
    });
    notificationsStore.unshift({
      id: nextNotifId++,
      title: `已發送求助俾${input.contact || "阿女・陳美玲"}`,
      body: `求助步驟：${input.step}，阿女可以即時遙距接手。`,
      time: "啱啱",
      unread: true,
      tone: "red",
    });
    return { id };
  },

  // ---------------- v4 Notifications ----------------

  async notifications(): Promise<NotificationItem[]> {
    return notificationsStore.map((n) => ({ ...n }));
  },

  async markAllNotificationsRead() {
    notificationsStore.forEach((n) => {
      n.unread = false;
    });
    return { ok: true };
  },

  async health() {
    return { service: "walkwith-v4-local", time: new Date().toISOString() };
  },
};
