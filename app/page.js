"use client";

import { useEffect, useMemo, useState } from "react";
import { supabase, isSupabaseConfigured } from "../lib/supabase";

const CATEGORIES = [
  "চাল-ডাল",
  "মাছ-মাংস",
  "সবজি",
  "ফল",
  "ডিম-দুধ",
  "তেল-মসলা",
  "ঔষধ",
  "গ্যাস-বিদ্যুৎ",
  "অন্যান্য",
];

const UNITS = ["কেজি", "পিস", "লিটার", "পোয়া", "ডজন", "প্যাকেট"];

const T = {
  bn: {
    appName: "আমার বাজার খরচ",
    tagline: "পরিবারের বাজারের হিসাব — একসাথে, সহজে",
    createFamily: "নতুন পরিবার তৈরি করুন",
    joinFamily: "পরিবারে যোগ দিন",
    familyName: "পরিবারের নাম",
    familyNamePh: "যেমন: রহমান পরিবার",
    yourName: "আপনার নাম",
    yourNamePh: "যেমন: রহিম",
    relation: "সম্পর্ক",
    relations: ["বাবা", "মা", "সন্তান", "দাদা/দাদি", "অন্যান্য"],
    familyCode: "পরিবার কোড",
    familyCodePh: "যেমন: BAZAR-XXXX",
    create: "পরিবার তৈরি করুন",
    join: "যোগ দিন",
    home: "হোম",
    list: "লিস্ট",
    expenses: "খরচ",
    dues: "বাকি",
    summary: "সামারি",
    settings: "সেটিংস",
    thisMonth: "এই মাসের মোট খরচ",
    budgetLeft: "বাজেট বাকি",
    todaySpent: "আজকের খরচ",
    totalDue: "মোট বাকি",
    addExpense: "খরচ যোগ করুন",
    addListItem: "লিস্টে যোগ করুন",
    addDue: "বাকি যোগ করুন",
    item: "আইটেম",
    amount: "টাকা (৳)",
    category: "ক্যাটাগরি",
    who: "কে কিনলো",
    shop: "দোকানের নাম",
    date: "তারিখ",
    note: "নোট (ঐচ্ছিক)",
    quantity: "পরিমাণ",
    unit: "একক",
    person: "ব্যক্তি / দোকান",
    type: "ধরন",
    types: ["বাকি", "উধার", "পাওনা"],
    paid: "শোধ হয়েছে",
    markPaid: "শোধ করুন",
    save: "সংরক্ষণ করুন",
    cancel: "বাতিল",
    delete: "মুছুন",
    monthlyBudget: "মাসিক বাজেট (৳)",
    setBudget: "বাজেট সেট করুন",
    whoSpent: "কে কত খরচ করলো",
    categoryWise: "ক্যাটাগরি অনুযায়ী",
    noData: "এখনো কোনো তথ্য নেই",
    noDataHint: "উপরে বাটনে ক্লিক করে প্রথম তথ্য যোগ করুন",
    budgetAlert: "বাজেটের ৮০% খরচ হয়ে গেছে! সাবধানে খরচ করুন।",
    budgetOver: "বাজেট শেষ! এই মাসে বাজেটের বেশি খরচ হয়েছে।",
    exportCsv: "CSV ডাউনলোড (এক্সপোর্ট)",
    sheetsLink: "Google Sheets-এ দেখুন",
    shareWhatsApp: "WhatsApp-এ শেয়ার",
    logout: "পরিবার থেকে বের হোন",
    demoMode: "ডেমো মোড — ডেটা এই ফোনেই সংরক্ষিত হবে",
    liveMode: "লাইভ মোড — Supabase-এ সংরক্ষিত",
    members: "পরিবারের সদস্য",
    addMemberHint: "নতুন সদস্য পরিবার কোড দিয়ে যোগ দেবে",
    language: "ভাষা",
    bengaliNumbers: "বাংলা সংখ্যা (০১২৩)",
    listEmpty: "লিস্ট খালি — আইটেম যোগ করুন",
    expenseEmpty: "কোনো খরচ নেই",
    dueEmpty: "কোনো বাকি নেই",
    bought: "কেনা হয়েছে",
    notBought: "কেনা হয়নি",
    codeCopied: "কোড কপি হয়েছে!",
    copyCode: "কোড কপি করুন",
    errorRequired: "সব ঘর পূরণ করুন",
    errorCode: "ভুল কোড — আবার চেষ্টা করুন",
    saved: "সংরক্ষণ হয়েছে!",
    errorSave: "সংরক্ষণ হয়নি — আবার চেষ্টা করুন",
    saving: "সংরক্ষণ হচ্ছে...",
    howItWorks: "কীভাবে কাজ করে?",
    howItWorksText: "১. পরিবার তৈরি করুন → কোড পাবেন  ২. কোড পরিবারের সবাইকে দিন  ৩. লিস্ট বানান, খরচ যোগ করুন, বাকি হিসাব রাখুন  ৪. মাস শেষে সামারি দেখুন",
    sheetsBackupNote: "Google Sheets ব্যাকআপ: সামারি ট্যাব থেকে এক্সপোর্ট করুন।",
    expensesCount: "টি খরচ",
    budgetLabel: "বাজেট",
    noBudget: "বাজেট সেট নেই",
    you: "আপনি",
    itemPh: "চাল, মাছ...",
    shopPh: "রহিম মুদি দোকান",
    dueUnpaid: "বাকি",
    invalidAmount: "সঠিক টাকার পরিমাণ দিন (০-এর বেশি)",
  },
  en: {
    appName: "Amar Bazar Khoroch",
    tagline: "Family market expenses — together, easily",
    createFamily: "Create new family",
    joinFamily: "Join a family",
    familyName: "Family name",
    familyNamePh: "e.g. Rahman Family",
    yourName: "Your name",
    yourNamePh: "e.g. Rahim",
    relation: "Relation",
    relations: ["Father", "Mother", "Child", "Grandparent", "Other"],
    familyCode: "Family code",
    familyCodePh: "e.g. BAZAR-XXXX",
    create: "Create family",
    join: "Join",
    home: "Home",
    list: "List",
    expenses: "Expenses",
    dues: "Dues",
    summary: "Summary",
    settings: "Settings",
    thisMonth: "This month's total",
    budgetLeft: "Budget left",
    todaySpent: "Today's spending",
    totalDue: "Total dues",
    addExpense: "Add expense",
    addListItem: "Add to list",
    addDue: "Add due",
    item: "Item",
    amount: "Amount (৳)",
    category: "Category",
    who: "Who bought",
    shop: "Shop name",
    date: "Date",
    note: "Note (optional)",
    quantity: "Quantity",
    unit: "Unit",
    person: "Person / Shop",
    type: "Type",
    types: ["Baki (due)", "Udhar (loan)", "Paona (receivable)"],
    paid: "Paid",
    markPaid: "Mark paid",
    save: "Save",
    cancel: "Cancel",
    delete: "Delete",
    monthlyBudget: "Monthly budget (৳)",
    setBudget: "Set budget",
    whoSpent: "Who spent how much",
    categoryWise: "By category",
    noData: "No data yet",
    noDataHint: "Tap the button above to add your first entry",
    budgetAlert: "80% of budget spent! Be careful.",
    budgetOver: "Budget finished! Over budget this month.",
    exportCsv: "Download CSV (export)",
    sheetsLink: "Open in Google Sheets",
    shareWhatsApp: "Share on WhatsApp",
    logout: "Leave family",
    demoMode: "Demo mode — data saved on this phone only",
    liveMode: "Live mode — saved to Supabase",
    members: "Family members",
    addMemberHint: "New members join with the family code",
    language: "Language",
    bengaliNumbers: "Bengali numbers (০১২৩)",
    listEmpty: "List is empty — add items",
    expenseEmpty: "No expenses",
    dueEmpty: "No dues",
    bought: "Bought",
    notBought: "Not bought",
    codeCopied: "Code copied!",
    copyCode: "Copy code",
    errorRequired: "Fill all fields",
    errorCode: "Wrong code — try again",
    saved: "Saved!",
    errorSave: "Save failed — please try again",
    saving: "Saving...",
    howItWorks: "How it works?",
    howItWorksText: "1. Create a family → get a code  2. Share the code with family  3. Make a list, add expenses, track dues  4. See monthly summary",
    sheetsBackupNote: "Google Sheets backup: export from the Summary tab.",
    expensesCount: "expenses",
    budgetLabel: "Budget",
    noBudget: "No budget set",
    you: "You",
    itemPh: "Rice, fish...",
    shopPh: "Rahim grocery shop",
    dueUnpaid: "Due",
    invalidAmount: "Enter a valid amount (greater than 0)",
  },
};

function toBnNum(n) {
  return String(n).replace(/\d/g, (d) => "০১২৩৪৫৬৭৮৯"[Number(d)]);
}

function genCode() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let s = "";
  for (let i = 0; i < 4; i++) s += chars[Math.floor(Math.random() * chars.length)];
  return `BAZAR-${s}`;
}

function uid() {
  if (typeof crypto !== "undefined" && crypto.randomUUID) return crypto.randomUUID();
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === "x" ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

function todayISO() {
  // Local date (not UTC) — Bangladesh is UTC+6, toISOString gives wrong day for 6 hours
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function monthKey(d = new Date()) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
}

// ---------- Local (demo) storage ----------
function localRead(key, fallback) {
  try {
    const v = localStorage.getItem(key);
    return v ? JSON.parse(v) : fallback;
  } catch {
    return fallback;
  }
}
function localWrite(key, val) {
  try {
    localStorage.setItem(key, JSON.stringify(val));
  } catch {}
}

// ---------- Data layer (Supabase or local) ----------
async function dbCreateFamily(name) {
  // Retry with a fresh code on unique-violation (code collision)
  for (let attempt = 0; attempt < 5; attempt++) {
    const code = genCode();
    if (isSupabaseConfigured) {
      const { data, error } = await supabase
        .from("families")
        .insert({ name, code })
        .select()
        .single();
      if (!error) return data;
      if (error.code !== "23505") throw error; // not a collision — fail fast
      continue; // collision — try a new code
    }
    const all = localRead("mb_families", []);
    if (all.some((f) => f.code === code)) continue;
    const fam = { id: uid(), name, code, created_at: new Date().toISOString() };
    all.push(fam);
    localWrite("mb_families", all);
    return fam;
  }
  throw new Error("code-collision");
}

async function dbFindFamily(code) {
  const c = code.trim().toUpperCase();
  if (isSupabaseConfigured) {
    const { data, error } = await supabase.from("families").select("*").eq("code", c).maybeSingle();
    if (error) throw error;
    return data;
  }
  return localRead("mb_families", []).find((f) => f.code === c) || null;
}

async function dbAddMember(familyId, userId, relation) {
  if (isSupabaseConfigured) {
    const { data, error } = await supabase
      .from("family_members")
      .insert({ family_id: familyId, user_id: userId, role: "member", relation })
      .select()
      .single();
    if (error) throw error;
    return data;
  }
  const all = localRead("mb_members", []);
  const m = { id: uid(), family_id: familyId, user_id: userId, relation, joined_at: new Date().toISOString() };
  all.push(m);
  localWrite("mb_members", all);
  return m;
}

async function dbLoadAll(familyId) {
  if (isSupabaseConfigured) {
    const tables = [
      ["members", "family_members", "joined_at", false],
      ["list", "shopping_list_items", "created_at", false],
      ["expenses", "expenses", "expense_date", false],
      ["dues", "dues", "created_at", false],
      ["budgets", "budgets", null, false],
      ["shops", "shops", "created_at", false],
      ["recurring", "recurring_expenses", "created_at", false],
      ["settlements", "settlements", "created_at", false],
      ["payments", "payments", "created_at", false],
      ["bills", "bills", "due_date", false],
      ["contributions", "fund_contributions", "created_at", false],
      ["activity", "activity", "created_at", false],
      ["lists", "lists", "created_at", false],
      ["stock", "stock", "updated_at", false],
      ["catBudgets", "category_budgets", null, false],
    ];
    const results = await Promise.all(
      tables.map(([key, table, orderCol, asc]) => {
        let q = supabase.from(table).select("*").eq("family_id", familyId);
        if (orderCol) q = q.order(orderCol, { ascending: asc });
        return q.then((r) => [key, r.data || []]);
      })
    );
    return Object.fromEntries(results);
  }
  const F = (key) => localRead(key, []).filter((x) => x.family_id === familyId);
  return {
    members: F("mb_members"),
    list: F("mb_list"),
    expenses: F("mb_expenses"),
    dues: F("mb_dues"),
    budgets: F("mb_budgets"),
    shops: F("mb_shops"),
    recurring: F("mb_recurring"),
    settlements: F("mb_settlements"),
    payments: F("mb_payments"),
    bills: F("mb_bills"),
    contributions: F("mb_contributions"),
    activity: F("mb_activity"),
    lists: F("mb_lists"),
    stock: F("mb_stock"),
    catBudgets: F("mb_catbudgets"),
  };
}

async function logActivity(familyId, userId, action, details) {
  try {
    await dbInsert(
      "activity",
      { family_id: familyId, user_id: userId, action, details },
      "mb_activity"
    );
  } catch {}
}

// ---------- Offline queue (Feature 82) ----------
function queueOffline(op) {
  const q = localRead("mb_offline_queue", []);
  q.push({ ...op, queued_at: new Date().toISOString() });
  localWrite("mb_offline_queue", q);
}
function readQueue() {
  return localRead("mb_offline_queue", []);
}
function clearQueue() {
  localWrite("mb_offline_queue", []);
}

// ---------- Smart helpers (Features 64, 66, 67, 68) ----------
const CATEGORY_KEYWORDS = {
  "চাল-ডাল": ["চাল", "ডাল", "আটা", "ময়দা", "সুজি", "rice", "dal", "lentil", "flour"],
  "মাছ-মাংস": ["মাছ", "মাংস", "গরু", "খাসি", "মুরগি", "ইলিশ", "রুই", "কাতলা", "fish", "meat", "chicken", "beef"],
  "সবজি": ["সবজি", "আলু", "পেঁয়াজ", "টমেটো", "কাঁচা", "vegetable", "potato", "onion", "tomato"],
  "ফল": ["ফল", "আম", "কলা", "আপেল", "fruit", "banana", "apple", "mango"],
  "ডিম-দুধ": ["ডিম", "দুধ", "দই", "egg", "milk", "yogurt"],
  "তেল-মসলা": ["তেল", "মসলা", "লবণ", "চিনি", "oil", "spice", "salt", "sugar"],
  "ঔষধ": ["ঔষধ", "ওষুধ", "medicine", "tablet", "syrup"],
  "গ্যাস-বিদ্যুৎ": ["গ্যাস", "বিদ্যুৎ", "বিল", "gas", "electricity", "bill"],
};

function smartCategory(itemName) {
  const s = String(itemName || "").toLowerCase();
  for (const [cat, keys] of Object.entries(CATEGORY_KEYWORDS)) {
    if (keys.some((k) => s.includes(k.toLowerCase()))) return cat;
  }
  return null;
}

function predictMonthTotal(monthExpenses, dayOfMonth) {
  if (!monthExpenses.length || dayOfMonth <= 0) return 0;
  const total = monthExpenses.reduce((s, e) => s + Number(e.amount || 0), 0);
  const daysInMonth = new Date(new Date().getFullYear(), new Date().getMonth() + 1, 0).getDate();
  return Math.round((total / dayOfMonth) * daysInMonth);
}

async function dbInsert(table, row, localKey) {
  if (isSupabaseConfigured) {
    const { data, error } = await supabase.from(table).insert(row).select().single();
    if (error) throw error;
    return data;
  }
  const all = localRead(localKey, []);
  const r = { ...row, id: uid(), created_at: new Date().toISOString() };
  all.unshift(r);
  localWrite(localKey, all);
  return r;
}

async function dbUpdate(table, id, patch, localKey) {
  if (isSupabaseConfigured) {
    const { data, error } = await supabase.from(table).update(patch).eq("id", id).select().single();
    if (error) throw error;
    return data;
  }
  const all = localRead(localKey, []);
  const i = all.findIndex((x) => x.id === id);
  if (i >= 0) {
    all[i] = { ...all[i], ...patch };
    localWrite(localKey, all);
    return all[i];
  }
  return null;
}

async function dbDelete(table, id, localKey) {
  if (isSupabaseConfigured) {
    const { error } = await supabase.from(table).delete().eq("id", id);
    if (error) throw error;
    return;
  }
  localWrite(localKey, localRead(localKey, []).filter((x) => x.id !== id));
}

// ---------- Main App ----------
export default function Home() {
  const [lang, setLang] = useState("bn");
  const [bnNum, setBnNum] = useState(true);
  const [family, setFamily] = useState(null);
  const [userId, setUserId] = useState(null);
  const [userName, setUserName] = useState("");
  const [members, setMembers] = useState([]);
  const [list, setList] = useState([]);
  const [expenses, setExpenses] = useState([]);
  const [dues, setDues] = useState([]);
  const [budgets, setBudgets] = useState([]);
  const [shops, setShops] = useState([]);
  const [recurring, setRecurring] = useState([]);
  const [settlements, setSettlements] = useState([]);
  const [payments, setPayments] = useState([]);
  const [bills, setBills] = useState([]);
  const [contributions, setContributions] = useState([]);
  const [activity, setActivity] = useState([]);
  const [lists, setLists] = useState([]);
  const [stock, setStock] = useState([]);
  const [catBudgets, setCatBudgets] = useState([]);
  const [tab, setTab] = useState("home");
  const [modal, setModal] = useState(null);
  const [editExpense, setEditExpense] = useState(null);
  const [editListItem, setEditListItem] = useState(null);
  const [editDue, setEditDue] = useState(null);
  const [toast, setToast] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [authMode, setAuthMode] = useState("create");
  // Feature settings (88, 89, 90, 59, 9)
  const [dark, setDark] = useState(false);
  const [fontSize, setFontSize] = useState("medium");
  const [lightMode, setLightMode] = useState(false);
  const [notifOn, setNotifOn] = useState(true);
  const [alertThresholds, setAlertThresholds] = useState([50, 80, 100]);
  const [online, setOnline] = useState(true);
  const [pin, setPin] = useState("");
  const [pinUnlocked, setPinUnlocked] = useState(false);
  const [expenseFilter, setExpenseFilter] = useState({ q: "", cat: "", member: "" });
  const [expenseLimit, setExpenseLimit] = useState(50);
  const [activeListId, setActiveListId] = useState(null);
  const [ocrBusy, setOcrBusy] = useState(false);
  const [listening, setListening] = useState(false);
  const [authEmail, setAuthEmail] = useState("");
  const [authPass, setAuthPass] = useState("");
  const [authMsg, setAuthMsg] = useState("");

  // forms
  const [fName, setFName] = useState("");
  const [fCode, setFCode] = useState("");
  const [fUserName, setFUserName] = useState("");
  const [fRelation, setFRelation] = useState(T.bn.relations[0]);
  const [eItem, setEItem] = useState("");
  const [eAmount, setEAmount] = useState("");
  const [eCategory, setECategory] = useState(CATEGORIES[0]);
  const [eShop, setEShop] = useState("");
  const [eDate, setEDate] = useState(todayISO());
  const [lItem, setLItem] = useState("");
  const [lQty, setLQty] = useState("1");
  const [lUnit, setLUnit] = useState("কেজি");
  const [lCategory, setLCategory] = useState(CATEGORIES[0]);
  const [dPerson, setDPerson] = useState("");
  const [dAmount, setDAmount] = useState("");
  const [dType, setDType] = useState("বাকি");
  const [bAmount, setBAmount] = useState("");

  const t = T[lang];
  const fmt = (n) => {
    const v = Number(n || 0).toLocaleString("en-IN");
    return bnNum ? toBnNum(v) : v;
  };

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 2500);
  };

  const reload = async (famId) => {
    const data = await dbLoadAll(famId);
    setMembers(data.members || []);
    setList(data.list || []);
    setExpenses(data.expenses || []);
    setDues(data.dues || []);
    setBudgets(data.budgets || []);
    setShops(data.shops || []);
    setRecurring(data.recurring || []);
    setSettlements(data.settlements || []);
    setPayments(data.payments || []);
    setBills(data.bills || []);
    setContributions(data.contributions || []);
    setActivity(data.activity || []);
    setLists(data.lists || []);
    setStock(data.stock || []);
    setCatBudgets(data.catBudgets || []);
  };

  // Keep relation default in sync with language (fixes bn/en mismatch)
  useEffect(() => {
    setFRelation(T[lang].relations[0]);
  }, [lang]);

  useEffect(() => {
    const savedLang = localRead("mb_lang", "bn");
    setLang(savedLang);
    setBnNum(localRead("mb_bnnum", true));
    setDark(localRead("mb_dark", false));
    setFontSize(localRead("mb_fontsize", "medium"));
    setLightMode(localRead("mb_lightmode", false));
    setNotifOn(localRead("mb_notif", true));
    const savedPin = localRead("mb_pin", "");
    setPin(savedPin);
    if (!savedPin) setPinUnlocked(true);
    setOnline(typeof navigator !== "undefined" ? navigator.onLine : true);

    const onOnline = async () => {
      setOnline(true);
      const q = readQueue();
      if (q.length && isSupabaseConfigured) {
        for (const op of q) {
          try {
            if (op.type === "insert") await dbInsert(op.table, op.row, op.localKey);
          } catch {}
        }
        clearQueue();
        if (savedFam?.id) reload(savedFam.id);
        showToast("অফলাইন ডেটা সিঙ্ক হয়েছে");
      }
    };
    const onOffline = () => setOnline(false);
    window.addEventListener("online", onOnline);
    window.addEventListener("offline", onOffline);

    const savedFam = localRead("mb_family", null);
    const savedUser = localRead("mb_user", null);
    if (savedFam && savedUser) {
      setFamily(savedFam);
      setUserId(savedUser.id);
      setUserName(savedUser.name || "");
      reload(savedFam.id).finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js").catch(() => {});
    }
    return () => {
      window.removeEventListener("online", onOnline);
      window.removeEventListener("offline", onOffline);
    };
  }, []);

  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.setAttribute("data-theme", dark ? "dark" : "light");
      document.documentElement.setAttribute("data-fontsize", fontSize);
    }
  }, [dark, fontSize]);

  const enterFamily = (fam, name, relation) => {
    const id = uid();
    dbAddMember(fam.id, id, relation)
      .then(() => {
        setFamily(fam);
        setUserId(id);
        setUserName(name);
        localWrite("mb_family", fam);
        localWrite("mb_user", { id, name, relation });
        reload(fam.id);
        showToast(t.saved);
      })
      .catch(() => showToast(t.errorRequired));
  };

  const handleCreate = async () => {
    if (!fName.trim() || !fUserName.trim()) return showToast(t.errorRequired);
    setLoading(true);
    try {
      const fam = await dbCreateFamily(fName.trim());
      enterFamily(fam, fUserName.trim(), fRelation);
    } catch {
      showToast(t.errorRequired);
    } finally {
      setLoading(false);
    }
  };

  const handleJoin = async () => {
    if (!fCode.trim() || !fUserName.trim()) return showToast(t.errorRequired);
    setLoading(true);
    try {
      const fam = await dbFindFamily(fCode);
      if (!fam) return showToast(t.errorCode);
      enterFamily(fam, fUserName.trim(), fRelation);
    } catch {
      showToast(t.errorCode);
    } finally {
      setLoading(false);
    }
  };

  const leave = () => {
    localWrite("mb_family", null);
    localWrite("mb_user", null);
    setFamily(null);
    setUserId(null);
    setMembers([]);
    setList([]);
    setExpenses([]);
    setDues([]);
    setBudgets([]);
  };

  // derived
  const mk = monthKey();
  const monthExpenses = useMemo(
    () => expenses.filter((e) => (e.expense_date || "").startsWith(mk)),
    [expenses, mk]
  );
  const monthTotal = monthExpenses.reduce((s, e) => s + Number(e.amount || 0), 0);
  const todayTotal = expenses
    .filter((e) => e.expense_date === todayISO())
    .reduce((s, e) => s + Number(e.amount || 0), 0);
  const dueTotal = dues.filter((d) => !d.is_paid).reduce((s, d) => s + Number(d.amount || 0), 0);
  const budget = budgets.find((b) => b.month === mk);
  const budgetLimit = budget ? Number(budget.limit_amount || 0) : 0;
  const budgetLeft = budgetLimit - monthTotal;
  const budgetPct = budgetLimit > 0 ? Math.min(100, (monthTotal / budgetLimit) * 100) : 0;

  const byMember = useMemo(() => {
    const map = {};
    monthExpenses.forEach((e) => {
      const key = e.spent_by || "unknown";
      map[key] = (map[key] || 0) + Number(e.amount || 0);
    });
    return Object.entries(map).sort((a, b) => b[1] - a[1]);
  }, [monthExpenses]);

  const byCategory = useMemo(() => {
    const map = {};
    monthExpenses.forEach((e) => {
      map[e.category || "অন্যান্য"] = (map[e.category || "অন্যান্য"] || 0) + Number(e.amount || 0);
    });
    return Object.entries(map).sort((a, b) => b[1] - a[1]);
  }, [monthExpenses]);

  const maxCat = byCategory.length ? byCategory[0][1] : 1;

  const memberName = (id) => {
    const m = members.find((x) => x.user_id === id);
    if (m) {
      // Disambiguate duplicate relations (e.g. two "সন্তান") with a counter
      const same = members.filter((x) => x.relation === m.relation);
      if (same.length > 1) {
        const idx = same.findIndex((x) => x.user_id === id) + 1;
        return `${m.relation} (${fmt(idx)})`;
      }
      return m.relation;
    }
    if (id === userId) return userName || t.you;
    return "—";
  };

  // actions
  const validAmount = (v) => {
    const n = Number(v);
    return Number.isFinite(n) && n > 0;
  };

  const saveExpense = async () => {
    if (saving) return; // prevent double-submit
    if (!eItem.trim() || !eAmount) return showToast(t.errorRequired);
    if (!validAmount(eAmount)) return showToast(t.invalidAmount);
    setSaving(true);
    try {
      const row = {
        family_id: family.id,
        item_name: eItem.trim(),
        amount: Number(eAmount),
        category: eCategory,
        spent_by: userId,
        shop_name: eShop.trim() || null,
        expense_date: eDate || todayISO(),
        note: null,
      };
      await dbInsert("expenses", row, "mb_expenses");
      setEItem("");
      setEAmount("");
      setEShop("");
      setModal(null);
      reload(family.id);
      showToast(t.saved);
    } catch {
      showToast(t.errorSave);
    } finally {
      setSaving(false);
    }
  };

  const saveListItem = async () => {
    if (saving) return;
    if (!lItem.trim()) return showToast(t.errorRequired);
    if (!validAmount(lQty)) return showToast(t.invalidAmount);
    setSaving(true);
    try {
      const row = {
        family_id: family.id,
        name: lItem.trim(),
        quantity: Number(lQty),
        unit: lUnit,
        category: lCategory,
        is_checked: false,
        added_by: userId,
      };
      await dbInsert("shopping_list_items", row, "mb_list");
      setLItem("");
      setLQty("1");
      setModal(null);
      reload(family.id);
      showToast(t.saved);
    } catch {
      showToast(t.errorSave);
    } finally {
      setSaving(false);
    }
  };

  const saveDue = async () => {
    if (saving) return;
    if (!dPerson.trim() || !dAmount) return showToast(t.errorRequired);
    if (!validAmount(dAmount)) return showToast(t.invalidAmount);
    setSaving(true);
    try {
      const row = {
        family_id: family.id,
        person_or_shop: dPerson.trim(),
        amount: Number(dAmount),
        type: dType,
        is_paid: false,
        due_date: todayISO(),
        note: null,
      };
      await dbInsert("dues", row, "mb_dues");
      setDPerson("");
      setDAmount("");
      setModal(null);
      reload(family.id);
      showToast(t.saved);
    } catch {
      showToast(t.errorSave);
    } finally {
      setSaving(false);
    }
  };

  const saveBudget = async () => {
    if (saving) return;
    if (!bAmount) return showToast(t.errorRequired);
    if (!validAmount(bAmount)) return showToast(t.invalidAmount);
    setSaving(true);
    try {
      const existing = budgets.find((b) => b.month === mk);
      if (existing) {
        await dbUpdate("budgets", existing.id, { limit_amount: Number(bAmount) }, "mb_budgets");
      } else {
        await dbInsert("budgets", { family_id: family.id, month: mk, limit_amount: Number(bAmount) }, "mb_budgets");
      }
      setBAmount("");
      setModal(null);
      reload(family.id);
      showToast(t.saved);
    } catch {
      showToast(t.errorSave);
    } finally {
      setSaving(false);
    }
  };

  const toggleList = async (item) => {
    try {
      await dbUpdate("shopping_list_items", item.id, { is_checked: !item.is_checked }, "mb_list");
      reload(family.id);
    } catch {
      showToast(t.errorSave);
    }
  };

  const markDuePaid = async (due) => {
    try {
      await dbUpdate("dues", due.id, { is_paid: !due.is_paid }, "mb_dues");
      reload(family.id);
    } catch {
      showToast(t.errorSave);
    }
  };

  const del = async (table, id, localKey) => {
    if (!confirm(t.delete + "?")) return;
    try {
      await dbDelete(table, id, localKey);
      reload(family.id);
    } catch {
      showToast(t.errorSave);
    }
  };

  const csvCell = (v) => {
    const s = String(v ?? "");
    return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  };

  const exportCSV = () => {
    const header = "Date,Item,Category,Amount,Who,Shop\n";
    const rows = expenses
      .map((e) =>
        [e.expense_date, e.item_name, e.category, e.amount, memberName(e.spent_by), e.shop_name || ""]
          .map(csvCell)
          .join(",")
      )
      .join("\n");
    // BOM so Excel opens Bengali correctly
    const blob = new Blob(["\uFEFF" + header + rows], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `bazar-${mk}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const shareWhatsApp = () => {
    const text = `🛒 ${family.name} (${family.code})\n${t.thisMonth}: ৳${fmt(monthTotal)}\n${t.totalDue}: ৳${fmt(dueTotal)}\n${t.budgetLeft}: ৳${fmt(budgetLeft)}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, "_blank");
  };

  const copyCode = async () => {
    try {
      await navigator.clipboard.writeText(family.code);
      showToast(t.codeCopied);
    } catch {
      showToast(family.code);
    }
  };

  // ---------- Voice Input (Feature 63) ----------
  const startVoice = (onText) => {
    const SR = typeof window !== "undefined" && (window.SpeechRecognition || window.webkitSpeechRecognition);
    if (!SR) return showToast("ভয়েস ইনপুট এই ব্রাউজারে সাপোর্ট করে না");
    const rec = new SR();
    rec.lang = lang === "bn" ? "bn-BD" : "en-US";
    setListening(true);
    rec.onresult = (e) => {
      const txt = e.results?.[0]?.[0]?.transcript || "";
      if (txt) onText(txt);
    };
    rec.onend = () => setListening(false);
    rec.onerror = () => setListening(false);
    rec.start();
  };

  // ---------- Receipt OCR Scan (Features 61, 62) ----------
  const scanReceipt = async (file) => {
    if (!file) return;
    setOcrBusy(true);
    try {
      const Tesseract = (await import("tesseract.js")).default;
      const { data } = await Tesseract.recognize(file, "eng+ben");
      const text = data?.text || "";
      const nums = text.match(/\d+(?:[.,]\d{1,2})?/g)?.map((x) => parseFloat(x.replace(",", "."))) || [];
      const maxNum = nums.length ? Math.max(...nums.filter((n) => n > 0 && n < 1000000)) : 0;
      const firstLine = text.split("\n").map((s) => s.trim()).find((s) => s.length > 2) || "রসিদ বাজার";
      if (!eItem) setEItem(firstLine.slice(0, 40));
      if (maxNum > 0) setEAmount(String(maxNum));
      const guessed = smartCategory(text);
      if (guessed) setECategory(guessed);
      showToast("রসিদ স্ক্যান সম্পন্ন");
    } catch {
      showToast("রসিদ স্ক্যান ব্যর্থ হয়েছে");
    } finally {
      setOcrBusy(false);
    }
  };

  // ---------- JSON Backup & Restore (Features 85, 86) ----------
  const exportJSONBackup = () => {
    const payload = {
      exported_at: new Date().toISOString(),
      family,
      members,
      list,
      expenses,
      dues,
      budgets,
      shops,
      recurring,
      settlements,
      payments,
      bills,
      contributions,
      lists,
      stock,
      catBudgets,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `bazar-backup-${todayISO()}.json`;
    a.click();
    showToast("ব্যাকআপ ডাউনলোড হয়েছে");
  };

  const restoreJSONBackup = async (file) => {
    if (!file) return;
    try {
      const data = JSON.parse(await file.text());
      if (data.expenses?.length) {
        for (const x of data.expenses) {
          await dbInsert("expenses", { ...x, id: undefined, family_id: family.id }, "mb_expenses");
        }
      }
      await reload(family.id);
      showToast("ব্যাকআপ রিস্টোর হয়েছে");
    } catch {
      showToast("ব্যাকআপ ফাইল সঠিক নয়");
    }
  };

  // ---------- PIN Lock Screen (Feature 91) ----------
  if (pin && !pinUnlocked) {
    return (
      <div className="pin-screen">
        <div className="card" style={{ maxWidth: 340, width: "100%", textAlign: "center" }}>
          <div style={{ fontSize: 36 }}>🔒</div>
          <h2 style={{ margin: "8px 0" }}>অ্যাপ লক</h2>
          <input
            type="password"
            className="input"
            placeholder="পিন লিখুন"
            onChange={(e) => {
              if (e.target.value === pin) setPinUnlocked(true);
            }}
          />
        </div>
      </div>
    );
  }

  // ---------- Auth screen ----------
  if (loading) {
    return (
      <div className="app">
        <div className="content" style={{ textAlign: "center", paddingTop: 80 }}>
          <div style={{ fontSize: 48 }}>🛒</div>
          <p>{t.appName}...</p>
        </div>
      </div>
    );
  }

  if (!family) {
    return (
      <div className="app">
        <div className="header">
          <div className="header-row">
            <div>
              <h1>🛒 {t.appName}</h1>
              <p>{t.tagline}</p>
            </div>
            <button
              className="lang-toggle"
              onClick={() => {
                const n = lang === "bn" ? "en" : "bn";
                setLang(n);
                localWrite("mb_lang", n);
              }}
            >
              {lang === "bn" ? "EN" : "বাংলা"}
            </button>
          </div>
          <div className="family-chip">{isSupabaseConfigured ? t.liveMode : t.demoMode}</div>
        </div>
        <div className="content">
          <div className="card">
            <div className="row" style={{ marginBottom: 14 }}>
              <button className={`btn ${authMode === "create" ? "" : "secondary"}`} onClick={() => setAuthMode("create")}>
                {t.createFamily}
              </button>
              <button className={`btn ${authMode === "join" ? "" : "secondary"}`} onClick={() => setAuthMode("join")}>
                {t.joinFamily}
              </button>
            </div>

            {authMode === "create" ? (
              <>
                <div className="field">
                  <label>{t.familyName}</label>
                  <input value={fName} onChange={(e) => setFName(e.target.value)} placeholder={t.familyNamePh} />
                </div>
                <div className="field">
                  <label>{t.yourName}</label>
                  <input value={fUserName} onChange={(e) => setFUserName(e.target.value)} placeholder={t.yourNamePh} />
                </div>
                <div className="field">
                  <label>{t.relation}</label>
                  <select value={fRelation} onChange={(e) => setFRelation(e.target.value)}>
                    {t.relations.map((r) => (
                      <option key={r} value={r}>
                        {r}
                      </option>
                    ))}
                  </select>
                </div>
                <button className="btn" onClick={handleCreate}>
                  {t.create}
                </button>
              </>
            ) : (
              <>
                <div className="field">
                  <label>{t.familyCode}</label>
                  <input
                    value={fCode}
                    onChange={(e) => setFCode(e.target.value.toUpperCase())}
                    placeholder={t.familyCodePh}
                    style={{ textTransform: "uppercase", letterSpacing: 2 }}
                  />
                </div>
                <div className="field">
                  <label>{t.yourName}</label>
                  <input value={fUserName} onChange={(e) => setFUserName(e.target.value)} placeholder={t.yourNamePh} />
                </div>
                <div className="field">
                  <label>{t.relation}</label>
                  <select value={fRelation} onChange={(e) => setFRelation(e.target.value)}>
                    {t.relations.map((r) => (
                      <option key={r} value={r}>
                        {r}
                      </option>
                    ))}
                  </select>
                </div>
                <button className="btn" onClick={handleJoin}>
                  {t.join}
                </button>
              </>
            )}
          </div>

          <div className="card">
            <h3>{t.howItWorks}</h3>
            <p className="muted small">{t.howItWorksText}</p>
            <p className="muted small">{t.sheetsBackupNote}</p>
          </div>
        </div>
      </div>
    );
  }

  // ---------- Main app ----------
  const tabs = [
    { id: "home", ico: "🏠", label: t.home },
    { id: "list", ico: "📋", label: t.list },
    { id: "expenses", ico: "💰", label: t.expenses },
    { id: "dues", ico: "📒", label: t.dues },
    { id: "summary", ico: "📊", label: t.summary },
    { id: "settings", ico: "⚙️", label: t.settings },
  ];

  return (
    <div className="app">
      <div className="header">
        <div className="header-row">
          <div>
            <h1>🛒 {family.name}</h1>
            <p>
              {userName} • {isSupabaseConfigured ? t.liveMode : t.demoMode}
            </p>
          </div>
          <button
            className="lang-toggle"
            onClick={() => {
              const n = lang === "bn" ? "en" : "bn";
              setLang(n);
              localWrite("mb_lang", n);
            }}
          >
            {lang === "bn" ? "EN" : "বাংলা"}
          </button>
        </div>
        <div className="family-chip">
          <span>
            {t.familyCode}: <code>{family.code}</code>
          </span>
          <button className="lang-toggle" onClick={copyCode}>
            {t.copyCode}
          </button>
        </div>
      </div>

      <div className="content">
        {budgetLimit > 0 && budgetLeft < 0 && (
          <div className="alert amber">⚠️ {t.budgetOver}</div>
        )}
        {budgetLimit > 0 && budgetLeft >= 0 && budgetPct >= 80 && (
          <div className="alert amber">⚠️ {t.budgetAlert}</div>
        )}

        {tab === "home" && (
          <>
            <div className="stats">
              <div className="stat">
                <div className="label">{t.thisMonth}</div>
                <div className="value">৳{fmt(monthTotal)}</div>
                <div className="sub">{fmt(monthExpenses.length)} {t.expensesCount}</div>
              </div>
              <div className="stat">
                <div className="label">{t.budgetLeft}</div>
                <div className="value">৳{fmt(Math.max(0, budgetLeft))}</div>
                <div className="sub">{budgetLimit ? `${t.budgetLabel} ৳${fmt(budgetLimit)}` : t.noBudget}</div>
              </div>
              <div className="stat">
                <div className="label">{t.todaySpent}</div>
                <div className="value">৳{fmt(todayTotal)}</div>
              </div>
              <div className="stat">
                <div className="label">{t.totalDue}</div>
                <div className="value">৳{fmt(dueTotal)}</div>
              </div>
            </div>

            {budgetLimit > 0 && (
              <div className="card">
                <div className="bar-row">
                  <div className="bar-label">
                    <span>{t.monthlyBudget}</span>
                    <span>
                      ৳{fmt(monthTotal)} / ৳{fmt(budgetLimit)} ({fmt(Math.round(budgetPct))}%)
                    </span>
                  </div>
                  <div className="bar">
                    <div className={budgetPct >= 100 ? "red" : budgetPct >= 80 ? "amber" : ""} style={{ width: `${budgetPct}%` }} />
                  </div>
                </div>
              </div>
            )}

            <div className="card">
              <h2>{t.whoSpent}</h2>
              {byMember.length === 0 ? (
                <div className="empty">
                  <div className="big">💰</div>
                  <div>{t.noData}</div>
                  <div className="muted">{t.noDataHint}</div>
                </div>
              ) : (
                byMember.map(([id, amt]) => (
                  <div className="list-item" key={id}>
                    <div className="grow">
                      <div className="name">{memberName(id)}</div>
                    </div>
                    <div className="amount">৳{fmt(amt)}</div>
                  </div>
                ))
              )}
            </div>

            <div className="card">
              <h2>📋 {t.list}</h2>
              {list.filter((x) => !x.is_checked).length === 0 ? (
                <div className="empty">
                  <div className="big">✅</div>
                  <div>{t.listEmpty}</div>
                </div>
              ) : (
                list
                  .filter((x) => !x.is_checked)
                  .slice(0, 5)
                  .map((x) => (
                    <div className="list-item" key={x.id}>
                      <div className="grow">
                        <div className="name">
                          {x.name} — {fmt(x.quantity)} {x.unit}
                        </div>
                        <div className="meta">{x.category}</div>
                      </div>
                      <span className="badge">{t.notBought}</span>
                    </div>
                  ))
              )}
              <button className="btn secondary" style={{ marginTop: 10 }} onClick={() => setTab("list")}>
                {t.list} →
              </button>
            </div>

            <button className="btn" onClick={() => setModal("expense")}>
              + {t.addExpense}
            </button>
          </>
        )}

        {tab === "list" && (
          <>
            <button className="btn" onClick={() => setModal("list")}>
              + {t.addListItem}
            </button>
            <div className="card" style={{ marginTop: 14 }}>
              {list.length === 0 ? (
                <div className="empty">
                  <div className="big">📋</div>
                  <div>{t.listEmpty}</div>
                </div>
              ) : (
                list.map((x) => (
                  <div className={`list-item ${x.is_checked ? "checked" : ""}`} key={x.id}>
                    <button className={`checkbox ${x.is_checked ? "on" : ""}`} aria-pressed={x.is_checked} aria-label={x.name} onClick={() => toggleList(x)}>
                      {x.is_checked ? "✓" : ""}
                    </button>
                    <div className="grow">
                      <div className="name">
                        {x.name} — {fmt(x.quantity)} {x.unit}
                      </div>
                      <div className="meta">{x.category}</div>
                    </div>
                    <span className={`badge ${x.is_checked ? "" : "amber"}`}>{x.is_checked ? t.bought : t.notBought}</span>
                    <button className="icon-btn" aria-label={t.delete} onClick={() => del("shopping_list_items", x.id, "mb_list")}>
                      🗑️
                    </button>
                  </div>
                ))
              )}
            </div>
          </>
        )}

        {tab === "expenses" && (
          <>
            <button className="btn" onClick={() => setModal("expense")}>
              + {t.addExpense}
            </button>
            <div className="card" style={{ marginTop: 14 }}>
              {expenses.length === 0 ? (
                <div className="empty">
                  <div className="big">💰</div>
                  <div>{t.expenseEmpty}</div>
                </div>
              ) : (
                expenses.map((e) => (
                  <div className="list-item" key={e.id}>
                    <div className="grow">
                      <div className="name">{e.item_name}</div>
                      <div className="meta">
                        {e.expense_date} • {e.category} • {memberName(e.spent_by)}
                        {e.shop_name ? ` • ${e.shop_name}` : ""}
                      </div>
                    </div>
                    <div className="amount">৳{fmt(e.amount)}</div>
                    <button className="icon-btn" aria-label={t.delete} onClick={() => del("expenses", e.id, "mb_expenses")}>
                      🗑️
                    </button>
                  </div>
                ))
              )}
            </div>
          </>
        )}

        {tab === "dues" && (
          <>
            <button className="btn" onClick={() => setModal("due")}>
              + {t.addDue}
            </button>
            <div className="card" style={{ marginTop: 14 }}>
              <h2>
                {t.totalDue}: ৳{fmt(dueTotal)}
              </h2>
              {dues.length === 0 ? (
                <div className="empty">
                  <div className="big">📒</div>
                  <div>{t.dueEmpty}</div>
                </div>
              ) : (
                dues.map((d) => (
                  <div className="list-item" key={d.id}>
                    <div className="grow">
                      <div className="name">{d.person_or_shop}</div>
                      <div className="meta">
                        {d.type} • {d.due_date || ""}
                      </div>
                    </div>
                    <div className="amount">৳{fmt(d.amount)}</div>
                    <span className={`badge ${d.is_paid ? "" : "red"}`}>{d.is_paid ? t.paid : t.dueUnpaid}</span>
                    <button className="btn small secondary" onClick={() => markDuePaid(d)}>
                      {t.markPaid}
                    </button>
                    <button className="icon-btn" aria-label={t.delete} onClick={() => del("dues", d.id, "mb_dues")}>
                      🗑️
                    </button>
                  </div>
                ))
              )}
            </div>
          </>
        )}

        {tab === "summary" && (
          <>
            <div className="card">
              <h2>📊 {t.thisMonth}: ৳{fmt(monthTotal)}</h2>
              <h3>{t.categoryWise}</h3>
              {byCategory.length === 0 ? (
                <div className="empty">
                  <div className="big">📊</div>
                  <div>{t.noData}</div>
                </div>
              ) : (
                byCategory.map(([cat, amt]) => (
                  <div className="bar-row" key={cat}>
                    <div className="bar-label">
                      <span>{cat}</span>
                      <span>৳{fmt(amt)}</span>
                    </div>
                    <div className="bar">
                      <div style={{ width: `${(amt / maxCat) * 100}%` }} />
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="card">
              <h2>{t.whoSpent}</h2>
              {byMember.length === 0 ? (
                <div className="empty">{t.noData}</div>
              ) : (
                byMember.map(([id, amt]) => (
                  <div className="list-item" key={id}>
                    <div className="grow">{memberName(id)}</div>
                    <div className="amount">৳{fmt(amt)}</div>
                  </div>
                ))
              )}
            </div>

            <div className="card">
              <h2>💾 {t.exportCsv}</h2>
              <button className="btn" onClick={exportCSV}>
                {t.exportCsv}
              </button>
              <div style={{ height: 10 }} />
              <a
                className="btn secondary"
                href="https://docs.google.com/spreadsheets/d/1d7vEB1HXaALn41BtvibuVcWeHH8N-KqM-GHa7Nz6gkE/edit"
                target="_blank"
                rel="noreferrer"
                style={{ textDecoration: "none" }}
              >
                {t.sheetsLink}
              </a>
              <div style={{ height: 10 }} />
              <button className="btn secondary" onClick={shareWhatsApp}>
                {t.shareWhatsApp}
              </button>
            </div>
          </>
        )}

        {tab === "settings" && (
          <>
            <div className="card">
              <h2>⚙️ {t.settings}</h2>
              <div className="field">
                <label>{t.language}</label>
                <select
                  value={lang}
                  onChange={(e) => {
                    setLang(e.target.value);
                    localWrite("mb_lang", e.target.value);
                  }}
                >
                  <option value="bn">বাংলা</option>
                  <option value="en">English</option>
                </select>
              </div>
              <label style={{ display: "flex", alignItems: "center", gap: 10, fontWeight: 600 }}>
                <input
                  type="checkbox"
                  checked={bnNum}
                  onChange={(e) => {
                    setBnNum(e.target.checked);
                    localWrite("mb_bnnum", e.target.checked);
                  }}
                />
                {t.bengaliNumbers}
              </label>
              <label style={{ display: "flex", alignItems: "center", gap: 10, fontWeight: 600, marginTop: 8 }}>
                <input
                  type="checkbox"
                  checked={dark}
                  onChange={(e) => {
                    setDark(e.target.checked);
                    localWrite("mb_dark", e.target.checked);
                  }}
                />
                ডার্ক মোড (Dark Mode)
              </label>
              <label style={{ display: "flex", alignItems: "center", gap: 10, fontWeight: 600, marginTop: 8 }}>
                <input
                  type="checkbox"
                  checked={lightMode}
                  onChange={(e) => {
                    setLightMode(e.target.checked);
                    localWrite("mb_lightmode", e.target.checked);
                  }}
                />
                লো-ডেটা / লাইট মোড
              </label>
              <div className="field" style={{ marginTop: 8 }}>
                <label>ফন্ট সাইজ</label>
                <select
                  value={fontSize}
                  onChange={(e) => {
                    setFontSize(e.target.value);
                    localWrite("mb_fontsize", e.target.value);
                  }}
                >
                  <option value="small">ছোট</option>
                  <option value="medium">মাঝারি</option>
                  <option value="large">বড়</option>
                </select>
              </div>
              <div className="field">
                <label>অ্যাপ পিন লক (খালি রাখলে বন্ধ)</label>
                <input
                  type="password"
                  value={pin}
                  placeholder="৪ সংখ্যার পিন"
                  onChange={(e) => {
                    setPin(e.target.value);
                    localWrite("mb_pin", e.target.value);
                  }}
                />
              </div>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 8 }}>
                <button className="btn btn-outline btn-xs" onClick={exportJSONBackup}>
                  JSON ব্যাকআপ
                </button>
                <label className="btn btn-outline btn-xs" style={{ cursor: "pointer" }}>
                  JSON রিস্টোর
                  <input
                    type="file"
                    accept=".json"
                    style={{ display: "none" }}
                    onChange={(e) => restoreJSONBackup(e.target.files?.[0])}
                  />
                </label>
              </div>
            </div>

            <div className="card">
              <h2>💰 {t.monthlyBudget}</h2>
              <p className="muted">
                {t.thisMonth}: ৳{fmt(monthTotal)} / ৳{fmt(budgetLimit)}
              </p>
              <div className="field">
                <input
                  type="number"
                  value={bAmount}
                  onChange={(e) => setBAmount(e.target.value)}
                  placeholder="20000"
                />
              </div>
              <button className="btn" onClick={() => setModal("budget")}>
                {t.setBudget}
              </button>
            </div>

            <div className="card">
              <h2>👨‍👩‍👧 {t.members}</h2>
              <p className="muted small">{t.addMemberHint}</p>
              {members
                .filter((m) => m.user_id !== userId)
                .map((m) => (
                  <div className="list-item" key={m.id}>
                    <div className="grow">{m.relation}</div>
                    <span className="badge">{m.role}</span>
                  </div>
                ))}
              <div className="list-item">
                <div className="grow">
                  {userName} ({t.you})
                </div>
                <span className="badge">{t.you}</span>
              </div>
            </div>

            <button className="btn danger" onClick={leave}>
              {t.logout}
            </button>
          </>
        )}
      </div>

      {/* Bottom nav */}
      <nav className="bottom-nav">
        {tabs.map((x) => (
          <button key={x.id} className={tab === x.id ? "active" : ""} aria-current={tab === x.id ? "page" : undefined} onClick={() => setTab(x.id)}>
            <span className="ico">{x.ico}</span>
            <span>{x.label}</span>
          </button>
        ))}
      </nav>

      {/* Modals */}
      {modal === "expense" && (
        <div className="modal-backdrop" onClick={() => setModal(null)}>
          <div className="modal" role="dialog" aria-modal="true" onClick={(e) => e.stopPropagation()}>
            <h2>+ {t.addExpense}</h2>
            <div style={{ display: "flex", gap: 8, marginBottom: 10, flexWrap: "wrap" }}>
              <button
                type="button"
                className="btn btn-outline btn-xs"
                onClick={() => startVoice((txt) => {
                  setEItem(txt);
                  const g = smartCategory(txt);
                  if (g) setECategory(g);
                })}
              >
                {listening ? "🎙️ শুনছি..." : "🎤 ভয়েস"}
              </button>
              <label className="btn btn-outline btn-xs" style={{ cursor: "pointer" }}>
                {ocrBusy ? "⏳ স্ক্যান হচ্ছে..." : "📷 রসিদ স্ক্যান"}
                <input
                  type="file"
                  accept="image/*"
                  capture="environment"
                  style={{ display: "none" }}
                  onChange={(e) => scanReceipt(e.target.files?.[0])}
                />
              </label>
            </div>
            <div className="field">
              <label>{t.item}</label>
              <input
                value={eItem}
                onChange={(e) => {
                  setEItem(e.target.value);
                  const g = smartCategory(e.target.value);
                  if (g) setECategory(g);
                }}
                placeholder={t.itemPh}
              />
            </div>
            <div className="row">
              <div className="field">
                <label>{t.amount}</label>
                <input type="number" min="0" value={eAmount} onChange={(e) => setEAmount(e.target.value)} placeholder="500" />
              </div>
              <div className="field">
                <label>{t.date}</label>
                <input type="date" value={eDate} onChange={(e) => setEDate(e.target.value)} />
              </div>
            </div>
            <div className="field">
              <label>{t.category}</label>
              <select value={eCategory} onChange={(e) => setECategory(e.target.value)}>
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <div className="field">
              <label>{t.shop}</label>
              <input value={eShop} onChange={(e) => setEShop(e.target.value)} placeholder={t.shopPh} />
            </div>
            <div className="row">
              <button className="btn secondary" onClick={() => setModal(null)}>
                {t.cancel}
              </button>
              <button className="btn" onClick={saveExpense} disabled={saving}>
                {t.save}
              </button>
            </div>
          </div>
        </div>
      )}

      {modal === "list" && (
        <div className="modal-backdrop" onClick={() => setModal(null)}>
          <div className="modal" role="dialog" aria-modal="true" onClick={(e) => e.stopPropagation()}>
            <h2>+ {t.addListItem}</h2>
            <div className="field">
              <label>{t.item}</label>
              <input value={lItem} onChange={(e) => setLItem(e.target.value)} placeholder={t.itemPh} />
            </div>
            <div className="row">
              <div className="field">
                <label>{t.quantity}</label>
                <input type="number" min="0" value={lQty} onChange={(e) => setLQty(e.target.value)} />
              </div>
              <div className="field">
                <label>{t.unit}</label>
                <select value={lUnit} onChange={(e) => setLUnit(e.target.value)}>
                  {UNITS.map((u) => (
                    <option key={u} value={u}>
                      {u}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="field">
              <label>{t.category}</label>
              <select value={lCategory} onChange={(e) => setLCategory(e.target.value)}>
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <div className="row">
              <button className="btn secondary" onClick={() => setModal(null)}>
                {t.cancel}
              </button>
              <button className="btn" onClick={saveListItem} disabled={saving}>
                {t.save}
              </button>
            </div>
          </div>
        </div>
      )}

      {modal === "due" && (
        <div className="modal-backdrop" onClick={() => setModal(null)}>
          <div className="modal" role="dialog" aria-modal="true" onClick={(e) => e.stopPropagation()}>
            <h2>+ {t.addDue}</h2>
            <div className="field">
              <label>{t.person}</label>
              <input value={dPerson} onChange={(e) => setDPerson(e.target.value)} placeholder={t.shopPh} />
            </div>
            <div className="row">
              <div className="field">
                <label>{t.amount}</label>
                <input type="number" min="0" value={dAmount} onChange={(e) => setDAmount(e.target.value)} placeholder="1200" />
              </div>
              <div className="field">
                <label>{t.type}</label>
                <select value={dType} onChange={(e) => setDType(e.target.value)}>
                  {t.types.map((x) => (
                    <option key={x} value={x}>
                      {x}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="row">
              <button className="btn secondary" onClick={() => setModal(null)}>
                {t.cancel}
              </button>
              <button className="btn" onClick={saveDue} disabled={saving}>
                {t.save}
              </button>
            </div>
          </div>
        </div>
      )}

      {modal === "budget" && (
        <div className="modal-backdrop" onClick={() => setModal(null)}>
          <div className="modal" role="dialog" aria-modal="true" onClick={(e) => e.stopPropagation()}>
            <h2>{t.setBudget}</h2>
            <div className="field">
              <label>{t.monthlyBudget}</label>
              <input type="number" min="0" value={bAmount} onChange={(e) => setBAmount(e.target.value)} placeholder="20000" />
            </div>
            <div className="row">
              <button className="btn secondary" onClick={() => setModal(null)}>
                {t.cancel}
              </button>
              <button className="btn" onClick={saveBudget} disabled={saving}>
                {t.save}
              </button>
            </div>
          </div>
        </div>
      )}

      {toast && (
        <div
          style={{
            position: "fixed",
            bottom: 90,
            left: "50%",
            transform: "translateX(-50%)",
            background: "#111",
            color: "#fff",
            padding: "10px 18px",
            borderRadius: 999,
            zIndex: 200,
            fontSize: 15,
          }}
        >
          {toast}
        </div>
      )}
    </div>
  );
}
