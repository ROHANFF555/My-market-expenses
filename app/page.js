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
  return new Date().toISOString().slice(0, 10);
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
  const code = genCode();
  if (isSupabaseConfigured) {
    const { data, error } = await supabase
      .from("families")
      .insert({ name, code })
      .select()
      .single();
    if (error) throw error;
    return data;
  }
  const fam = { id: uid(), name, code, created_at: new Date().toISOString() };
  const all = localRead("mb_families", []);
  all.push(fam);
  localWrite("mb_families", all);
  return fam;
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
    const [members, list, expenses, dues, budgets] = await Promise.all([
      supabase.from("family_members").select("*").eq("family_id", familyId).order("joined_at"),
      supabase.from("shopping_list_items").select("*").eq("family_id", familyId).order("created_at", { ascending: false }),
      supabase.from("expenses").select("*").eq("family_id", familyId).order("expense_date", { ascending: false }),
      supabase.from("dues").select("*").eq("family_id", familyId).order("created_at", { ascending: false }),
      supabase.from("budgets").select("*").eq("family_id", familyId),
    ]);
    return {
      members: members.data || [],
      list: list.data || [],
      expenses: expenses.data || [],
      dues: dues.data || [],
      budgets: budgets.data || [],
    };
  }
  return {
    members: localRead("mb_members", []).filter((m) => m.family_id === familyId),
    list: localRead("mb_list", []).filter((x) => x.family_id === familyId),
    expenses: localRead("mb_expenses", []).filter((x) => x.family_id === familyId),
    dues: localRead("mb_dues", []).filter((x) => x.family_id === familyId),
    budgets: localRead("mb_budgets", []).filter((x) => x.family_id === familyId),
  };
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
  const [tab, setTab] = useState("home");
  const [modal, setModal] = useState(null); // expense | list | due | budget
  const [toast, setToast] = useState("");
  const [loading, setLoading] = useState(true);
  const [authMode, setAuthMode] = useState("create");

  // forms
  const [fName, setFName] = useState("");
  const [fCode, setFCode] = useState("");
  const [fUserName, setFUserName] = useState("");
  const [fRelation, setFRelation] = useState("বাবা");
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
    setMembers(data.members);
    setList(data.list);
    setExpenses(data.expenses);
    setDues(data.dues);
    setBudgets(data.budgets);
  };

  useEffect(() => {
    const savedLang = localRead("mb_lang", "bn");
    setLang(savedLang);
    setBnNum(localRead("mb_bnnum", true));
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
  }, []);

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
    if (m) return m.relation;
    if (id === userId) return userName || "আপনি";
    return "—";
  };

  // actions
  const saveExpense = async () => {
    if (!eItem.trim() || !eAmount) return showToast(t.errorRequired);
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
  };

  const saveListItem = async () => {
    if (!lItem.trim()) return showToast(t.errorRequired);
    const row = {
      family_id: family.id,
      name: lItem.trim(),
      quantity: Number(lQty) || 1,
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
  };

  const saveDue = async () => {
    if (!dPerson.trim() || !dAmount) return showToast(t.errorRequired);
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
  };

  const saveBudget = async () => {
    if (!bAmount) return showToast(t.errorRequired);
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
  };

  const toggleList = async (item) => {
    await dbUpdate("shopping_list_items", item.id, { is_checked: !item.is_checked }, "mb_list");
    reload(family.id);
  };

  const markDuePaid = async (due) => {
    await dbUpdate("dues", due.id, { is_paid: !due.is_paid }, "mb_dues");
    reload(family.id);
  };

  const del = async (table, id, localKey) => {
    if (!confirm(t.delete + "?")) return;
    await dbDelete(table, id, localKey);
    reload(family.id);
  };

  const exportCSV = () => {
    const header = "Date,Item,Category,Amount,Who,Shop\n";
    const rows = expenses
      .map((e) => `${e.expense_date},${e.item_name},${e.category},${e.amount},${memberName(e.spent_by)},${e.shop_name || ""}`)
      .join("\n");
    const blob = new Blob([header + rows], { type: "text/csv;charset=utf-8;" });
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
            <h3>কীভাবে কাজ করে?</h3>
            <p className="muted small">
              ১. পরিবার তৈরি করুন → কোড পাবেন &nbsp; ২. কোড পরিবারের সবাইকে দিন &nbsp; ৩. লিস্ট বানান, খরচ যোগ করুন,
              বাকি হিসাব রাখুন &nbsp; ৪. মাস শেষে সামারি দেখুন
            </p>
            <p className="muted small">Google Sheets ব্যাকআপ: সেটিংস থেকে এক্সপোর্ট করুন।</p>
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
                <div className="sub">{monthExpenses.length}টি খরচ</div>
              </div>
              <div className="stat">
                <div className="label">{t.budgetLeft}</div>
                <div className="value">৳{fmt(Math.max(0, budgetLeft))}</div>
                <div className="sub">{budgetLimit ? `বাজেট ৳${fmt(budgetLimit)}` : "বাজেট সেট নেই"}</div>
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
                    <button className={`checkbox ${x.is_checked ? "on" : ""}`} onClick={() => toggleList(x)}>
                      {x.is_checked ? "✓" : ""}
                    </button>
                    <div className="grow">
                      <div className="name">
                        {x.name} — {fmt(x.quantity)} {x.unit}
                      </div>
                      <div className="meta">{x.category}</div>
                    </div>
                    <span className={`badge ${x.is_checked ? "" : "amber"}`}>{x.is_checked ? t.bought : t.notBought}</span>
                    <button className="icon-btn" onClick={() => del("shopping_list_items", x.id, "mb_list")}>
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
                    <button className="icon-btn" onClick={() => del("expenses", e.id, "mb_expenses")}>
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
                    <span className={`badge ${d.is_paid ? "" : "red"}`}>{d.is_paid ? t.paid : t.notBought}</span>
                    <button className="btn small secondary" onClick={() => markDuePaid(d)}>
                      {t.markPaid}
                    </button>
                    <button className="icon-btn" onClick={() => del("dues", d.id, "mb_dues")}>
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
              {members.map((m) => (
                <div className="list-item" key={m.id}>
                  <div className="grow">{m.relation}</div>
                  <span className="badge">{m.role}</span>
                </div>
              ))}
              <div className="list-item">
                <div className="grow">{userName} (আপনি)</div>
                <span className="badge">আপনি</span>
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
          <button key={x.id} className={tab === x.id ? "active" : ""} onClick={() => setTab(x.id)}>
            <span className="ico">{x.ico}</span>
            <span>{x.label}</span>
          </button>
        ))}
      </nav>

      {/* Modals */}
      {modal === "expense" && (
        <div className="modal-backdrop" onClick={() => setModal(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h2>+ {t.addExpense}</h2>
            <div className="field">
              <label>{t.item}</label>
              <input value={eItem} onChange={(e) => setEItem(e.target.value)} placeholder="চাল, মাছ..." />
            </div>
            <div className="row">
              <div className="field">
                <label>{t.amount}</label>
                <input type="number" value={eAmount} onChange={(e) => setEAmount(e.target.value)} placeholder="500" />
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
              <input value={eShop} onChange={(e) => setEShop(e.target.value)} placeholder="রহিম মুদি দোকান" />
            </div>
            <div className="row">
              <button className="btn secondary" onClick={() => setModal(null)}>
                {t.cancel}
              </button>
              <button className="btn" onClick={saveExpense}>
                {t.save}
              </button>
            </div>
          </div>
        </div>
      )}

      {modal === "list" && (
        <div className="modal-backdrop" onClick={() => setModal(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h2>+ {t.addListItem}</h2>
            <div className="field">
              <label>{t.item}</label>
              <input value={lItem} onChange={(e) => setLItem(e.target.value)} placeholder="চাল, ডাল..." />
            </div>
            <div className="row">
              <div className="field">
                <label>{t.quantity}</label>
                <input type="number" value={lQty} onChange={(e) => setLQty(e.target.value)} />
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
              <button className="btn" onClick={saveListItem}>
                {t.save}
              </button>
            </div>
          </div>
        </div>
      )}

      {modal === "due" && (
        <div className="modal-backdrop" onClick={() => setModal(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h2>+ {t.addDue}</h2>
            <div className="field">
              <label>{t.person}</label>
              <input value={dPerson} onChange={(e) => setDPerson(e.target.value)} placeholder="রহিম মুদি দোকান" />
            </div>
            <div className="row">
              <div className="field">
                <label>{t.amount}</label>
                <input type="number" value={dAmount} onChange={(e) => setDAmount(e.target.value)} placeholder="1200" />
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
              <button className="btn" onClick={saveDue}>
                {t.save}
              </button>
            </div>
          </div>
        </div>
      )}

      {modal === "budget" && (
        <div className="modal-backdrop" onClick={() => setModal(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h2>{t.setBudget}</h2>
            <div className="field">
              <label>{t.monthlyBudget}</label>
              <input type="number" value={bAmount} onChange={(e) => setBAmount(e.target.value)} placeholder="20000" />
            </div>
            <div className="row">
              <button className="btn secondary" onClick={() => setModal(null)}>
                {t.cancel}
              </button>
              <button className="btn" onClick={saveBudget}>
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
