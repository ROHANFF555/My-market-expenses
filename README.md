# আমার বাজার খরচ — My Market Expenses

বাংলাদেশি পরিবারের জন্য বাজারের হিসাব অ্যাপ — কে কত খরচ করলো, বাজারের লিস্ট শেয়ার, মাস শেষে সামারি, বাকি/উধারের হিসাব।

**সম্পূর্ণ Zero-Cost স্ট্যাক:** Next.js PWA + Supabase Free + Vercel Free + Google Sheets ব্যাকআপ।

## ফিচার (MVP)

- পরিবার তৈরি ও পরিবার কোড দিয়ে সদস্য জয়েন
- শেয়ার্ড বাজারের লিস্ট (পরিমাণ, একক, চেক)
- খরচ যোগ — কে কিনলো, কী, কত টাকা, দোকান
- কে কত খরচ করলো + মাসিক সামারি (ক্যাটাগরি চার্ট)
- বাকি/উধার খাতা — দোকানদারের কাছে বাকি, শোধের হিসাব
- মাসিক বাজেট + সতর্কতা, বাংলা/English, বাংলা সংখ্যা
- CSV এক্সপোর্ট, WhatsApp শেয়ার, Google Sheets ব্যাকআপ
- PWA — ফোনে "Add to Home Screen" করলেই অ্যাপ

## চালানো (লোকাল)

```bash
npm install
cp .env.example .env.local   # Supabase URL + ANON KEY বসান
npm run dev                  # http://localhost:3000
```

Supabase env না থাকলে **ডেমো মোডে** চলবে (ডেটা ফোনেই সংরক্ষিত)।

## ডিপ্লয় (Vercel)

1. Vercel-এ প্রজেক্ট তৈরি (Framework: Next.js)
2. Env vars: `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`
3. Deploy — `*.vercel.app` লিংক পাবেন

## ডাটাবেস (Supabase)

টেবিল: `profiles`, `families`, `family_members`, `shopping_list_items`, `expenses`, `dues`, `budgets`
(RLS চালু, MVP-তে permissive পলিসি — প্রোডাকশনে Auth-ভিত্তিক পলিসি যোগ করুন)

## লিংক

- Google Sheets হিসাব: https://docs.google.com/spreadsheets/d/1d7vEB1HXaALn41BtvibuVcWeHH8N-KqM-GHa7Nz6gkE/edit
- Notion ডকুমেন্টেশন: https://app.notion.com/p/432749127bd081a7839df9e8a9424047
- পরিকল্পনা: `PLAN.md` • Zero-Cost গাইড: `ZERO_COST_PLAN.md`
