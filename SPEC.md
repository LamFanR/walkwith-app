# WalkWith 同行 — Mobile App Build Spec

Build a **working Android app** with Expo + React Native + TypeScript that talks to the
local backend at `http://10.0.2.2:8787` (Android emulator → host loopback).

The visual system is already designed (48 screens). Use it exactly:

- Canvas 390×844 (phone). Palette:
  - ink field `#16211D`, paper `#EDEAE1`, card `#FAF8F2`
  - body text `#232C27`, muted `#4A5148`
  - vermilion accent `#A33427`, vermilion dark `#7B2419`
  - sage `#DDE2D7`, sage dark `#94A28D`
- Fonts: `NotoSerifTC` for display/headings (weight 900), `NotoSansTC` for UI text.
- Buttons: solid face + an 8px darker slab underneath (`base` offset +8px), icon + label centred.
- Every screen: an ink header block with a huge watermark glyph at 6% white, plus a title.
- Bottom tab bar (首頁 / 搵醫師 / 我的) on main screens.

## Build order

1. Scaffold the Expo project in **this directory** (`E:/WalkWith/app`): `package.json`,
   `app.json`, `tsconfig.json`, `App.tsx`, `babel.config.js`, `metro.config.js`.
   Use Expo SDK 54, React 19, React Native 0.76+. Do **not** run `expo prebuild` yet.
2. `src/theme.ts` — colours + type roles.
3. `src/api.ts` — fetch wrapper for every endpoint listed below.
4. `src/ui/` — reusable components: `Btn`, `Row`, `Card`, `Header`, `TabBar`, `Stars`, `Field`.
5. `src/screens/` — the screens below. Keep them in **Traditional Chinese, Cantonese voice**.

## Screens (phase 1 — the working core)

| screen | what it does |
|---|---|
| `Splash` | brand + loading ring, then auto-advance |
| `Welcome` | the 4 things the app does (search / ride / family / help), 下一步 |
| `LoginPhone` | phone input → `POST /api/auth/send-code` |
| `LoginCode` | 6-digit code → `POST /api/auth/verify`, store token |
| `Home` | big 「撳住講」 button + 「自己揀醫師」 |
| `Symptom` | 4 body options → next |
| `PractitionerList` | `GET /api/practitioners`; each card shows name, reg no, **price in red**, **service**, access, **5 stars**, rating |
| `PractitionerDetail` | `GET /api/practitioners/:id` + 預約接載 button |
| `Booking` | `POST /api/bookings` → shows plate/driver/ETA, 我上咗車 |
| `Record` | `GET /api/visits` |
| `Fee` | fee breakdown + 付款 |
| `Pay` | `POST /api/payments` → receipt |
| `Settings` | 大字/語言/家人幫助版 |

## API (already implemented in `../server/src/index.ts`)

```
POST /api/auth/send-code  {phone}                → {demoCode}
POST /api/auth/verify     {phone, code}          → {token, user}
POST /api/auth/profile    {token,name,age,district,mobility}
GET  /api/practitioners    ?district=&feeMax=&access=&lang=
GET  /api/practitioners/:id
POST /api/bookings         {token,practitionerId,date,time,needRamp}
GET  /api/bookings/:id
POST /api/bookings/:id/status {status}
POST /api/payments         {token,bookingId,consultFee,medicineFee,rideFee,method}
GET  /api/payments?token=
GET  /api/visits?token=
GET  /api/family?token=
POST /api/family/pair      {token,name,relation,role}
POST /api/family/claim     {token,pairCode}
POST /api/help             {token,step,contact,message}
GET  /api/health
```

## Rules

- No external UI kit. Everything drawn with core RN components + the theme.
- Minimum body text 16px, buttons 96px tall, every row 84px tall.
- Keep the app **runnable** (`npx expo start` must boot). Do not leave TODO stubs in the
  screens that are listed above.
- Write real code, not placeholders. If an endpoint fails, show a readable error in Chinese.
