import { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import {
  doc,
  getDoc,
  setDoc,
  collection,
  getDocs,
  deleteDoc,
} from "firebase/firestore";
import { db } from "../firebase.js";
import {
  LayoutDashboard,
  Receipt,
  Wallet,
  Flag,
  BarChart3,
  Settings as SettingsIcon,
  Lightbulb,
  Sun,
  Moon,
  Home,
  Bot,
  LogOut,
  X,
  Send,
  CheckCircle2,
  Fingerprint,
  Calendar,
  Download,
  Smartphone,
  Shield,
  Bell,
  User,
  Trash2,
  Pencil,
} from "lucide-react";

const NavLink = ({ to, icon: Icon, label, active, dark }) => (
  <Link
    to={to}
    className={`flex items-center px-4 py-3 rounded-lg ${active ? "bg-blue-600 text-white font-bold" : dark ? "text-gray-300 hover:bg-gray-800 text-sm font-medium" : "text-gray-600 hover:bg-gray-100 text-sm font-medium"}`}
  >
    <Icon size={20} className="mr-3" />
    {label}
  </Link>
);
const Toggle = ({ checked, onChange }) => (
  <button
    type="button"
    onClick={() => onChange(!checked)}
    className={`w-11 h-6 rounded-full relative shrink-0 transition-colors ${checked ? "bg-blue-600" : "bg-gray-300"}`}
  >
    <span
      className={`absolute top-[2px] h-5 w-5 rounded-full bg-white transition-all ${checked ? "left-[22px]" : "left-[2px]"}`}
    />
  </button>
);

const DEFAULT_SETTINGS = {
  mpesaNumber: "+254 712 345 678",
  stkPush: true,
  smsParse: true,
  fuliza: true,
  sweep: false,
  biometric: true,
  twoFA: true,
  chamaAlert: true,
  payday: "25",
  displayName: "",
  phone: "",
};

const Settings = () => {
  const navigate = useNavigate();
  const { user, logout, updateDisplayName } = useAuth();
  const uid = user?.uid;
  const transactions = useSelector((s) => s.transactions?.list || []);

  const [dark, setDark] = useState(
    () => localStorage.getItem("akiba_dark") === "true",
  );
  const toggleDark = () => {
    const v = !dark;
    setDark(v);
    localStorage.setItem("akiba_dark", String(v));
  };

  const [chatOpen, setChatOpen] = useState(false);
  const [chatInput, setChatInput] = useState("");
  const [chatMessages, setChatMessages] = useState([
    {
      from: "bot",
      text: "Hi! Ask me: how to change payday, how to export, or how to turn on 2FA.",
    },
  ]);

  const [settings, setSettings] = useState(DEFAULT_SETTINGS);
  const [savedSettings, setSavedSettings] = useState(DEFAULT_SETTINGS);
  const [toast, setToast] = useState("");
  const [showEditProfile, setShowEditProfile] = useState(false);
  const [showClearConfirm, setShowClearConfirm] = useState(false);
  const [editName, setEditName] = useState("");
  const [editPhone, setEditPhone] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!uid) return;
    const load = async () => {
      try {
        const ref = doc(db, "users", uid, "settings", "main");
        const snap = await getDoc(ref);
        let parsed = { ...DEFAULT_SETTINGS };
        if (snap.exists()) {
          parsed = { ...DEFAULT_SETTINGS, ...snap.data() };
        }
        if (!parsed.displayName) parsed.displayName = user?.displayName || "";
        if (!parsed.phone) parsed.phone = user?.phoneNumber || "";
        if (
          !parsed.mpesaNumber ||
          parsed.mpesaNumber === DEFAULT_SETTINGS.mpesaNumber
        ) {
          parsed.mpesaNumber = user?.phoneNumber || parsed.mpesaNumber;
        }
        setSettings(parsed);
        setSavedSettings(parsed);
      } catch (e) {
        console.error("load settings", e);
      }
    };
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [uid]);

  const incomeAll = transactions
    .filter((t) => t.type === "income")
    .reduce((s, t) => s + Number(t.amount), 0);
  const expensesAll = transactions
    .filter((t) => t.type === "expense")
    .reduce((s, t) => s + Number(t.amount), 0);
  const balance = incomeAll - expensesAll;
  const displayName =
    settings.displayName?.split(" ")[0] ||
    user?.displayName?.split(" ")[0] ||
    user?.email?.split("@")[0] ||
    "Mwonge";
  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };
  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 3500);
  };
  const update = (key, val) => setSettings((s) => ({ ...s, [key]: val }));
  const isDirty = JSON.stringify(settings) !== JSON.stringify(savedSettings);

  // Save settings to Firebase
  const saveChanges = async () => {
    if (!uid) return;
    setSaving(true);
    try {
      await setDoc(doc(db, "users", uid, "settings", "main"), settings, {
        merge: true,
      });
      // If name changed here, also update real profile
      if (settings.displayName && settings.displayName !== user?.displayName) {
        await updateDisplayName(settings.displayName);
      }
      setSavedSettings(settings);
      showToast("Settings Saved — preferences synchronized to Firebase.");
    } catch (e) {
      console.error(e);
      showToast("Could not save. Check internet and try again.");
    } finally {
      setSaving(false);
    }
  };
  const discardChanges = () => {
    setSettings(savedSettings);
    showToast("Changes discarded.");
  };

  const openEditProfile = () => {
    setEditName(settings.displayName || user?.displayName || "");
    setEditPhone(settings.mpesaNumber || user?.phoneNumber || "");
    setShowEditProfile(true);
  };


  const saveProfile = async (e) => {
    e.preventDefault();
    if (!uid) return;
    const next = {
      ...settings,
      displayName: editName.trim(),
      mpesaNumber: editPhone.trim(),
      phone: editPhone.trim(),
    };
    try {
      if (next.displayName && next.displayName !== user?.displayName) {
        await updateDisplayName(next.displayName);
      }
      await setDoc(doc(db, "users", uid, "settings", "main"), next, {
        merge: true,
      });
      
      await setDoc(
        doc(db, "users", uid),
        { phoneNumber: next.phone },
        { merge: true },
      );
      setSettings(next);
      setSavedSettings(next);
      setShowEditProfile(false);
      showToast("Profile updated — name changed everywhere.");
    } catch (err) {
      console.error(err);
      showToast("Could not update profile. Try again.");
    }
  };
  const exportCSV = () => {
    const header = "Date,Title,Category,Method,Type,Amount,Note\n";
    const rows = transactions
      .map(
        (t) =>
          `${t.date},"${(t.title || "").replace(/"/g, "")}",${t.category},${t.method},${t.type},${t.amount},"${(t.note || "").replace(/"/g, "")}"`,
      )
      .join("\n");
    const blob = new Blob([header + rows], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `akiba-kra-statement-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    showToast(`Exported ${transactions.length} transactions for KRA / audit.`);
  };

  
  const clearAllData = async () => {
    if (!uid) return;
    try {
      for (const col of ["transactions", "budgets", "goals"]) {
        const snap = await getDocs(collection(db, "users", uid, col));
        for (const d of snap.docs) {
          await deleteDoc(d.ref);
        }
      }
      await setDoc(doc(db, "users", uid, "settings", "main"), DEFAULT_SETTINGS);
      setShowClearConfirm(false);
      showToast("All Firebase data cleared. Refresh to start fresh.");
      setTimeout(() => window.location.reload(), 1200);
    } catch (e) {
      console.error(e);
      showToast("Could not clear. Try again.");
    }
  };
  const handleChatSend = (e) => {
    e.preventDefault();
    if (!chatInput.trim()) return;
    const q = chatInput.toLowerCase();
    let reply =
      "Try: 'how to change payday', 'how to export for KRA', or 'how to turn on 2FA'.";
    if (q.includes("payday") || q.includes("salary"))
      reply = `Your payday cycle is set to the ${settings.payday}th of the month. Change it in Salary & Chama Cycles, then Save Changes.`;
    else if (q.includes("kra") || q.includes("export") || q.includes("tax"))
      reply = `Tap Export CSV in KRA Tax & M-Pesa CSV Export — it exports all ${transactions.length} of your real transactions for iTax.`;
    else if (q.includes("2fa") || q.includes("security") || q.includes("pin"))
      reply = `2FA on KSh 10,000+ is ${settings.twoFA ? "ON" : "OFF"} and Biometric is ${settings.biometric ? "ON" : "OFF"}. Toggle them in Quick Security, then Save.`;
    else if (q.includes("mpesa") || q.includes("phone"))
      reply = `Linked M-Pesa line: ${settings.mpesaNumber}. Edit it in Profile Details. STK Push Tracker is ${settings.stkPush ? "ON" : "OFF"}.`;
    setChatMessages([
      ...chatMessages,
      { from: "you", text: chatInput },
      { from: "bot", text: reply },
    ]);
    setChatInput("");
  };

  
  const bg = dark ? "bg-gray-900 text-white" : "bg-gray-50 text-gray-900";
  const card = dark ? "bg-gray-800 text-white" : "bg-white text-gray-900";
  const input = dark
    ? "bg-gray-700 border-gray-600 text-white placeholder-gray-400"
    : "bg-white border-gray-200 text-gray-900";
  const muted = dark ? "text-gray-400" : "text-gray-500";
  
  const inner = dark ? "bg-gray-700 text-white" : "bg-white text-gray-900";
  const innerBorder = dark ? "border-gray-600" : "border-gray-200";
  const innerBlue = dark
    ? "bg-blue-900/30 border-blue-800"
    : "bg-blue-50 border-blue-100";

  return (
    <div className={`min-h-screen ${bg}`}>
      <aside
        className={`hidden lg:flex fixed left-0 top-0 h-full w-64 z-50 flex-col justify-between py-6 shadow-sm border-r ${dark ? "bg-gray-800 border-gray-700" : "bg-white border-gray-200"}`}
      >
        <div>
          <div className="px-6 mb-8 flex items-center gap-3">
            <div className="w-9 h-9 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold">
              <Wallet size={20} />
            </div>
            <span className="font-bold text-lg">Akiba</span>
          </div>
          <nav className="px-4 space-y-1">
            <NavLink
              to="/dashboard"
              icon={LayoutDashboard}
              label="Dashboard"
              dark={dark}
            />
            <NavLink
              to="/transactions"
              icon={Receipt}
              label="Transactions"
              dark={dark}
            />
            <NavLink to="/budgets" icon={Wallet} label="Budgets" dark={dark} />
            <NavLink to="/goals" icon={Flag} label="Goals" dark={dark} />
            <NavLink
              to="/reports"
              icon={BarChart3}
              label="Reports"
              dark={dark}
            />
            <NavLink
              to="/settings"
              icon={SettingsIcon}
              label="Settings"
              active
              dark={dark}
            />
          </nav>
        </div>
        <div className="mx-4 p-4 rounded-xl bg-blue-100 text-blue-900">
          <div className="flex items-center gap-2 mb-1">
            <Lightbulb size={18} className="text-blue-600" />
            <span className="text-[11px] font-bold uppercase text-blue-600">
              Smart Tip
            </span>
          </div>
          <p className="text-xs text-blue-900">
            Save 20% of your M-Pesa inflows automatically
          </p>
        </div>
        <div className="mx-4 mt-4">
          <button
            onClick={handleLogout}
            className="w-full flex items-center px-4 py-3 rounded-lg text-red-600 hover:bg-red-50 font-medium text-sm"
          >
            <LogOut size={20} className="mr-3" />
            Log Out
          </button>
        </div>
      </aside>
      <div className="lg:pl-64">
        <header
          className={`fixed top-0 left-0 lg:left-64 right-0 h-16 backdrop-blur-xl shadow-sm z-40 ${dark ? "bg-gray-900/80" : "bg-white/80"}`}
        >
          <div className="h-16 w-full px-4 lg:px-8 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-blue-600 rounded-lg flex items-center justify-center text-white lg:hidden font-bold">
                <Wallet size={20} />
              </div>
              <span className="font-semibold">Welcome back, {displayName}</span>
            </div>
            <div className="flex items-center gap-4">
              
              <button
                onClick={toggleDark}
                className="w-9 h-9 rounded-full bg-gray-100 border flex items-center justify-center"
                title="Toggle dark mode"
              >
                {dark ? (
                  <Moon size={18} className="text-blue-600" />
                ) : (
                  <Sun size={18} className="text-blue-600" />
                )}
              </button>
              <div className="text-right hidden sm:block">
                <span className={`block text-[11px] ${muted}`}>
                  Total Balance
                </span>
                <span className="font-semibold">
                  KSh {balance.toLocaleString()}
                </span>
              </div>
              <div className="w-9 h-9 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold text-sm shadow-sm">
                {displayName.charAt(0).toUpperCase()}
              </div>
            </div>
          </div>
        </header>

        <main className="pt-16 pb-24 lg:pb-12 px-4 lg:px-8">
          <div className="flex flex-col w-full space-y-6 pt-4">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pt-1">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-[11px] uppercase tracking-wider text-green-600 font-bold">
                    Fintech Vault Security
                  </span>
                </div>
                <h1 className="text-3xl font-bold tracking-tight">
                  Account & Settings
                </h1>
                <p className={`text-sm ${muted} max-w-2xl`}>
                  Manage your personal profile, Kenyan financial integrations
                  (M-Pesa, Bank accounts), notifications, security, and
                  preferences.
                </p>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <button
                  onClick={discardChanges}
                  disabled={!isDirty}
                  className="px-4 py-2 rounded-lg bg-white border border-gray-300 text-gray-700 hover:bg-gray-50 font-medium shadow-sm disabled:opacity-50"
                >
                  Discard Changes
                </button>
                <button
                  onClick={saveChanges}
                  disabled={saving}
                  className="flex items-center gap-1.5 px-5 py-2 rounded-lg bg-blue-600 text-white font-medium shadow-md hover:bg-blue-700 disabled:opacity-50"
                >
                  <CheckCircle2 size={18} />
                  <span>{saving ? "Saving..." : "Save Changes"}</span>
                </button>
              </div>
            </div>
            {isDirty && (
              <p className="text-xs text-amber-600 font-medium">
                You have unsaved changes — click Save Changes.
              </p>
            )}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-7 space-y-6">
                <section
                  className={`${card} rounded-xl border p-6 shadow-sm space-y-5`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2 border-b border-gray-100 dark:border-gray-700">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl bg-green-50 text-green-700 border border-green-200 flex items-center justify-center font-bold text-lg">
                        MP
                      </div>
                      <div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <h2 className="text-xl font-bold">
                            M-Pesa Express & Daraja
                          </h2>
                          <span className="px-2 py-0.5 rounded-full bg-green-50 text-green-700 border border-green-200 text-[11px] font-semibold flex items-center gap-1">
                            <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />{" "}
                            Live Sync
                          </span>
                        </div>
                        <p className={`text-sm ${muted}`}>
                          Linked Safaricom Line:{" "}
                          <strong className="font-mono">
                            {settings.mpesaNumber}
                          </strong>
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() =>
                          showToast(
                            "Syncing M-Pesa… Import a CSV in Reports to pull your latest statement.",
                          )
                        }
                        className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-green-50 text-green-700 border border-green-200 hover:bg-green-100 font-medium text-sm"
                      >
                        <Smartphone size={16} />
                        <span>Sync Now</span>
                      </button>
                      <button
                        onClick={() => navigate("/reports")}
                        className="px-3 py-1.5 rounded-lg bg-blue-600 text-white font-medium text-sm hover:bg-blue-700 shadow-sm"
                      >
                        Manage Rails
                      </button>
                    </div>
                  </div>
                  <div className="space-y-3 pt-1">
                    <h3 className="font-bold">Automations & Push Triggers</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {[
                        {
                          key: "stkPush",
                          title: "Instant STK Push Tracker",
                          desc: "Auto-prompts on Till & Paybill outflows",
                        },
                        {
                          key: "smsParse",
                          title: "Auto-Parse SMS Receipts",
                          desc: "Reads MPESA confirmation codes in real time",
                        },
                        {
                          key: "fuliza",
                          title: "Fuliza Overdraft Alert",
                          desc: "Warning when wallet falls below KSh 500",
                        },
                        {
                          key: "sweep",
                          title: "M-Shwari & SACCO Sweep",
                          desc: "Auto-moves surplus above KSh 5,000",
                        },
                      ].map((t) => (
                        <div
                          key={t.key}
                          className={`p-3.5 rounded-xl ${inner} border ${innerBorder} flex items-start justify-between gap-3`}
                        >
                          <div>
                            <p className="font-semibold text-sm">{t.title}</p>
                            <p className={`text-xs ${muted}`}>{t.desc}</p>
                          </div>
                          <Toggle
                            checked={settings[t.key]}
                            onChange={(v) => update(t.key, v)}
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                  <div
                    className={`p-4 rounded-xl ${innerBlue} border space-y-3`}
                  >
                    <div className="flex items-center justify-between">
                      <h4 className="font-bold">
                        Auto-Categorized Paybills & Tills
                      </h4>
                      <span className="text-xs text-blue-600 font-semibold">
                        Used by Reports Import
                      </span>
                    </div>
                    <p className={`text-sm ${muted}`}>
                      Incoming & outgoing M-Pesa receipts are parsed to
                      matching budgets:
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {[
                        "KPLC Prepaid / Tokens - Utilities",
                        "Naivas & Carrefour - Groceries",
                        "Nairobi Water (NWSC) - Housing",
                        "Total & Rubis Petrol - Transport",
                      ].map((r) => (
                        <span
                          key={r}
                          className={`inline-flex items-center px-3 py-1 rounded-full ${inner} border ${innerBorder} text-xs font-semibold shadow-sm`}
                        >
                          {r}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="pt-2 space-y-3">
                    <div className="flex items-center justify-between">
                      <h3 className="font-bold">Linked Accounts & SACCOs</h3>
                      <span className={`text-xs ${muted}`}>
                        Pesalink Instant Clearing
                      </span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div
                        className={`p-3.5 rounded-lg ${inner} border ${innerBorder} flex items-center justify-between`}
                      >
                        <div className="flex items-center gap-2.5">
                          <div className="w-9 h-9 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center font-bold text-xs">
                            NCBA
                          </div>
                          <div>
                            <p className="font-bold text-sm">NCBA Bank Kenya</p>
                            <p className={`text-xs ${muted}`}>
                              Salary A/C | Ending 8492
                            </p>
                          </div>
                        </div>
                        <span className="px-2 py-0.5 rounded-full bg-green-50 text-green-700 border border-green-200 text-[11px] font-semibold">
                          Connected
                        </span>
                      </div>
                      <div
                        className={`p-3.5 rounded-lg ${inner} border ${innerBorder} flex items-center justify-between`}
                      >
                        <div className="flex items-center gap-2.5">
                          <div className="w-9 h-9 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center font-bold text-xs">
                            SS
                          </div>
                          <div>
                            <p className="font-bold text-sm">Stima SACCO</p>
                            <p className={`text-xs ${muted}`}>
                              Member #ST-44910
                            </p>
                          </div>
                        </div>
                        <span className="px-2 py-0.5 rounded-full bg-green-50 text-green-700 border border-green-200 text-[11px] font-semibold">
                          Auto-Sweep
                        </span>
                      </div>
                    </div>
                  </div>
                </section>
                <section
                  className={`${card} rounded-xl border p-5 shadow-sm space-y-4`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <User size={20} className="text-blue-600" />
                      <h3 className="text-xl font-semibold">Profile Details</h3>
                    </div>
                    <button
                      onClick={openEditProfile}
                      className="px-3 py-1.5 rounded-lg bg-white border border-gray-300 text-gray-700 text-sm font-semibold hover:bg-gray-50 shadow-sm flex items-center gap-1"
                    >
                      <Pencil size={14} /> Edit Profile
                    </button>
                  </div>
                  <div
                    className={`flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-3.5 rounded-xl ${inner} border ${innerBorder}`}
                  >
                    <div className="flex items-center gap-3.5">
                      <div className="w-14 h-14 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold text-xl shadow-sm ring-2 ring-blue-300">
                        {displayName.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <h4 className="font-bold">
                          {settings.displayName ||
                            user?.displayName ||
                            "David Mwonge"}
                        </h4>
                        <p className={`text-sm ${muted}`}>
                          {user?.email || "mwonge@gmail.com"}
                        </p>
                        <p className="text-xs text-green-600 font-semibold">
                          {settings.mpesaNumber} | Nairobi, Kenya
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 sm:border-l sm:border-gray-200 sm:pl-4">
                      <div className="w-7 h-7 rounded bg-blue-50 border border-blue-200 flex items-center justify-center text-blue-700 font-bold text-xs">
                        KES
                      </div>
                      <div>
                        <p className="text-xs font-semibold">Kenyan Shilling</p>
                        <p className={`text-[11px] ${muted}`}>
                          Default Base (KSh)
                        </p>
                      </div>
                    </div>
                  </div>
                </section>
              </div>
              <div className="lg:col-span-5 space-y-6">
                <section
                  className={`${card} rounded-xl border p-6 shadow-sm space-y-4`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Fingerprint size={22} className="text-blue-600" />
                      <h2 className="text-xl font-semibold">Quick Security</h2>
                    </div>
                  </div>
                  <div className="space-y-3 divide-y divide-gray-100 dark:divide-gray-700">
                    <div className="flex items-center justify-between pt-1">
                      <div className="pr-3">
                        <p className="font-semibold">
                          Biometric / Face ID Unlock
                        </p>
                        <p className={`text-sm ${muted}`}>
                          Instant fingerprint authentication on mobile
                        </p>
                      </div>
                      <Toggle
                        checked={settings.biometric}
                        onChange={(v) => update("biometric", v)}
                      />
                    </div>
                    <div className="flex items-center justify-between pt-3">
                      <div className="pr-3">
                        <p className="font-semibold">
                          4-Digit App Security PIN
                        </p>
                        <p className={`text-sm ${muted}`}>
                          Set quick access code for fast money transfers
                        </p>
                      </div>
                      <button
                        onClick={() =>
                          showToast(
                            "PIN change is a demo in this version — your PIN is stored locally and never sent to a server.",
                          )
                        }
                        className="px-3 py-1.5 rounded-lg bg-gray-100 hover:bg-gray-200 font-semibold text-xs border shrink-0"
                      >
                        Change PIN
                      </button>
                    </div>
                    <div className="flex items-center justify-between pt-3">
                      <div className="pr-3">
                        <p className="font-semibold">
                          2FA on Outward KSh 10,000+
                        </p>
                        <p className={`text-sm ${muted}`}>
                          SMS verification code before sending funds
                        </p>
                      </div>
                      <Toggle
                        checked={settings.twoFA}
                        onChange={(v) => update("twoFA", v)}
                      />
                    </div>
                  </div>
                </section>
                <section
                  className={`${card} rounded-xl border p-6 shadow-sm space-y-4`}
                >
                  <div className="flex items-center gap-2">
                    <Calendar size={22} className="text-green-600" />
                    <h2 className="text-xl font-semibold">
                      Salary & Chama Cycles
                    </h2>
                  </div>
                  <div className="space-y-3.5">
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between">
                        <label className="font-semibold text-sm">
                          Monthly Payday Cycle
                        </label>
                        <span className="text-xs text-blue-600 font-semibold">
                          Corporate Schedule
                        </span>
                      </div>
                      <select
                        value={settings.payday}
                        onChange={(e) => update("payday", e.target.value)}
                        className={`w-full px-3 py-2 rounded-lg border ${input}`}
                      >
                        <option value="20">
                          20th of the Month (Mid-month)
                        </option>
                        <option value="25">
                          25th (Kenyan Corporate Payday)
                        </option>
                        <option value="28">
                          28th - 31st (Month-end Salary)
                        </option>
                        <option value="1">1st of Every Month</option>
                      </select>
                      <p className={`text-xs ${muted}`}>
                        Budgets in this app reset on the 1st. Your payday (
                        {settings.payday}th) is saved here for the next
                        version's payday-based reset.
                      </p>
                    </div>
                    <div
                      className={`p-3.5 rounded-lg ${inner} border ${innerBorder} flex items-center justify-between gap-3`}
                    >
                      <div>
                        <p className="font-semibold text-sm">
                          Chama Merry-Go-Round Alert
                        </p>
                        <p className={`text-xs ${muted}`}>
                          Reminders 48h before group contribution dates
                        </p>
                      </div>
                      <Toggle
                        checked={settings.chamaAlert}
                        onChange={(v) => update("chamaAlert", v)}
                      />
                    </div>
                    <div
                      className={`p-3 rounded-lg ${inner} border ${innerBorder} flex items-center justify-between text-xs`}
                    >
                      <span>East Africa Time (EAT - UTC+3)</span>
                      <span className="text-green-600 font-semibold">
                        Standard Format (DD/MM/YYYY)
                      </span>
                    </div>
                  </div>
                </section>
                <div
                  className={`${card} p-5 rounded-xl border shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4`}
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-1.5">
                      <Download size={18} className="text-red-700" />
                      <h3 className="font-bold">KRA Tax & M-Pesa CSV Export</h3>
                    </div>
                    <p className={`text-sm ${muted}`}>
                      Certified annual statement for iTax returns and audit
                      filing — {transactions.length} transactions
                    </p>
                  </div>
                  <button
                    onClick={exportCSV}
                    className="px-4 py-2 rounded-lg bg-red-50 text-red-700 border border-red-200 font-semibold text-sm hover:bg-red-100 shrink-0 flex items-center gap-1.5"
                  >
                    <Download size={16} />
                    <span>Export CSV</span>
                  </button>
                </div>
                <div
                  className={`${card} p-5 rounded-xl border border-red-200 shadow-sm space-y-3`}
                >
                  <div className="flex items-center gap-2">
                    <Trash2 size={18} className="text-red-600" />
                    <h3 className="font-bold text-red-700">
                      Danger Zone — Data & Privacy
                    </h3>
                  </div>
                  <p className={`text-sm ${muted}`}>
                    Clears all Transactions, Budgets, Goals and Settings stored
                    in Firebase for this account.
                  </p>
                  <button
                    onClick={() => setShowClearConfirm(true)}
                    className="px-4 py-2 rounded-lg bg-red-600 text-white font-medium text-sm hover:bg-red-700"
                  >
                    Clear All Data
                  </button>
                </div>
                <div
                  className={`${card} p-5 rounded-xl border shadow-sm flex items-center gap-3`}
                >
                  <Bell size={20} className="text-blue-600 shrink-0" />
                  <div>
                    <p className="font-semibold text-sm">Notifications</p>
                    <p className={`text-xs ${muted}`}>
                      Budget alerts, goal milestones and Chama reminders are
                      controlled by the toggles above.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
      <div className="lg:hidden fixed bottom-0 left-0 right-0 h-16 shadow z-50 bg-white dark:bg-gray-800">
        <nav className="h-full flex items-center justify-around px-1">
          <Link
            to="/dashboard"
            className="flex flex-col items-center text-gray-500"
          >
            <Home size={20} />
            <span className="text-[10px]">Home</span>
          </Link>
          <Link
            to="/transactions"
            className="flex flex-col items-center text-gray-500"
          >
            <Receipt size={20} />
            <span className="text-[10px]">Money</span>
          </Link>
          <Link
            to="/budgets"
            className="flex flex-col items-center text-gray-500"
          >
            <Wallet size={20} />
            <span className="text-[10px]">Budgets</span>
          </Link>
          <Link
            to="/goals"
            className="flex flex-col items-center text-gray-500"
          >
            <Flag size={20} />
            <span className="text-[10px]">Goals</span>
          </Link>
          <Link
            to="/reports"
            className="flex flex-col items-center text-gray-500"
          >
            <BarChart3 size={20} />
            <span className="text-[10px]">Reports</span>
          </Link>
          <Link
            to="/settings"
            className="flex flex-col items-center text-blue-600 font-bold"
          >
            <SettingsIcon size={20} />
            <span className="text-[10px]">Settings</span>
          </Link>
        </nav>
      </div>
      {showEditProfile && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <div className={`${card} rounded-2xl shadow-xl w-full max-w-md p-6`}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-semibold">Edit Profile</h3>
              <button
                onClick={() => setShowEditProfile(false)}
                className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center"
              >
                <X size={18} />
              </button>
            </div>
            <form onSubmit={saveProfile} className="space-y-3">
              <div>
                <label className="block text-xs font-medium mb-1.5">
                  Full Name
                </label>
                <input
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  placeholder="Wanjiku Nyambura Kamau"
                  className={`w-full border rounded-lg px-3 py-2.5 ${input}`}
                />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1.5">
                  M-Pesa / Phone Number
                </label>
                <input
                  value={editPhone}
                  onChange={(e) => setEditPhone(e.target.value)}
                  placeholder="+254 712 345 678"
                  className={`w-full border rounded-lg px-3 py-2.5 ${input}`}
                />
              </div>
              <p className={`text-xs ${muted}`}>
                Email is managed by your login account and can't be changed
                here.
              </p>
              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowEditProfile(false)}
                  className="px-4 py-2 rounded-lg bg-gray-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-lg bg-blue-600 text-white font-medium"
                >
                  Save Profile
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
      {showClearConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <div className={`${card} rounded-2xl shadow-xl w-full max-w-md p-6`}>
            <h3 className="text-xl font-semibold mb-2">Clear all data?</h3>
            <p className={`text-sm ${muted} mb-4`}>
              This deletes every transaction, budget, goal and setting in
              Firebase for this account. This cannot be undone.
            </p>
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setShowClearConfirm(false)}
                className="px-4 py-2 rounded-lg bg-gray-100"
              >
                Cancel
              </button>
              <button
                onClick={clearAllData}
                className="px-5 py-2 rounded-lg bg-red-600 text-white font-medium"
              >
                Yes, Clear Everything
              </button>
            </div>
          </div>
        </div>
      )}
      {toast && (
        <div className="fixed bottom-24 lg:bottom-6 right-6 bg-gray-900 text-white px-5 py-3 rounded-xl shadow-xl flex items-center gap-3 z-50">
          <CheckCircle2 size={24} className="text-green-400" />
          <div>
            <p className="font-bold text-sm">Settings Saved</p>
            <p className="text-xs text-gray-300">{toast}</p>
          </div>
        </div>
      )}
      {chatOpen && (
        <div
          className={`fixed bottom-24 right-6 z-50 w-[320px] max-w-[90vw] rounded-2xl shadow-2xl overflow-hidden ${dark ? "bg-gray-800" : "bg-white"}`}
        >
          <div className="bg-blue-600 text-white p-4 flex justify-between items-center">
            <span className="font-bold flex items-center gap-2">
              <Bot size={20} /> Akiba Assistant
            </span>
            <button onClick={() => setChatOpen(false)}>
              <X size={20} />
            </button>
          </div>
          <div className="h-64 overflow-y-auto p-3 space-y-2">
            {chatMessages.map((m, i) => (
              <div
                key={i}
                className={`p-2 rounded-lg text-sm max-w-[85%] ${m.from === "bot" ? "bg-gray-100 text-gray-800" : "bg-blue-600 text-white ml-auto"}`}
              >
                {m.text}
              </div>
            ))}
          </div>
          <form onSubmit={handleChatSend} className="flex p-2 gap-2 border-t">
            <input
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              placeholder="Ask about settings..."
              className={`flex-1 border rounded-lg px-3 py-2 text-sm ${input}`}
            />
            <button className="bg-blue-600 text-white p-2 rounded-lg">
              <Send size={18} />
            </button>
          </form>
        </div>
      )}
      <div className="fixed bottom-20 lg:bottom-8 right-6 z-50">
        <button
          onClick={() => setChatOpen(!chatOpen)}
          className="w-14 h-14 rounded-full bg-blue-600 text-white shadow-lg flex items-center justify-center"
        >
          <Bot size={24} />
        </button>
      </div>
    </div>
  );
};
export default Settings;
