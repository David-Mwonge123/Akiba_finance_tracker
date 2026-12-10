import { useState, useEffect, useMemo } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import {
  collection,
  query,
  orderBy,
  onSnapshot,
  doc,
  updateDoc,
  deleteDoc,
  getDocs,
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
  LogOut,
  Search,
  Trash2,
  Mail,
  MailOpen,
  CheckCircle2,
  MessageSquare,
  Users,
  Inbox,
  ShieldCheck,
} from "lucide-react";

const ADMIN_EMAIL = "mwongedave75@gmail.com";

const NavLink = ({ to, icon: Icon, label, active, dark }) => (
  <Link
    to={to}
    className={`flex items-center px-4 py-3 rounded-lg ${active ? "bg-blue-600 text-white font-bold" : dark ? "text-gray-300 hover:bg-gray-800 text-sm font-medium" : "text-gray-600 hover:bg-gray-100 text-sm font-medium"}`}
  >
    <Icon size={20} className="mr-3" />
    {label}
  </Link>
);

const SUBJECT_LABELS = {
  statement: "M-Pesa Statement Help",
  general: "General Inquiry",
  feature: "Feature Request",
  partnership: "Business / SACCO Partnership",
  bug: "Bug Report",
};

const Admin = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const [dark, setDark] = useState(
    () => localStorage.getItem("akiba_dark") === "true",
  );
  const toggleDark = () => {
    const v = !dark;
    setDark(v);
    localStorage.setItem("akiba_dark", String(v));
  };

  const [messages, setMessages] = useState([]);
  const [usersCount, setUsersCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [filterSubject, setFilterSubject] = useState("all");
  const [filterStatus, setFilterStatus] = useState("all");
  const [expandedId, setExpandedId] = useState(null);

 
  useEffect(() => {
    if (user === undefined) return;
    if (!user) {
      navigate("/login");
      return;
    }
    if (user.email !== ADMIN_EMAIL) {
      navigate("/dashboard");
    }
  }, [user, navigate]);

  // Real-Time messages
  useEffect(() => {
    if (!user || user.email !== ADMIN_EMAIL) return;
    const q = query(
      collection(db, "contactMessages"),
      orderBy("createdAt", "desc"),
    );
    const unsub = onSnapshot(
      q,
      (snap) => {
        const list = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
        setMessages(list);
        setLoading(false);
      },
      (err) => {
        console.error("Admin messages:", err);
        setLoading(false);
      },
    );
    return () => unsub();
  }, [user]);

  useEffect(() => {
    if (!user || user.email !== ADMIN_EMAIL) return;
    const loadUsers = async () => {
      try {
        const snap = await getDocs(collection(db, "users"));
        setUsersCount(snap.size);
      } catch (e) {
        setUsersCount(0);
      }
    };
    loadUsers();
  }, [user]);

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  const markRead = async (id, value) => {
    try {
      await updateDoc(doc(db, "contactMessages", id), {
        read: value,
        status: value ? "read" : "unread",
      });
    } catch (e) {
      console.error(e);
      alert("Could not update. Check Firestore rules.");
    }
  };

  const markReplied = async (id) => {
    try {
      await updateDoc(doc(db, "contactMessages", id), {
        read: true,
        status: "replied",
        repliedAt: new Date(),
      });
    } catch (e) {
      console.error(e);
      alert("Could not update. Check Firestore rules.");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this message? This cannot be undone.")) return;
    try {
      await deleteDoc(doc(db, "contactMessages", id));
    } catch (e) {
      console.error(e);
      alert("Could not delete. Check Firestore rules.");
    }
  };

  const displayName =
    user?.displayName?.split(" ")[0] || user?.email?.split("@")[0] || "Admin";

  if (!user || user.email !== ADMIN_EMAIL) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <p className="text-gray-500">Checking access...</p>
      </div>
    );
  }

  const total = messages.length;
  const unread = messages.filter(
    (m) => !m.read && m.status !== "replied",
  ).length;
  const replied = messages.filter((m) => m.status === "replied").length;

  const filtered = useMemo(() => {
    return messages.filter((m) => {
      const hay =
        `${m.name || ""} ${m.email || ""} ${m.message || ""} ${m.subject || ""}`.toLowerCase();
      if (search && !hay.includes(search.toLowerCase())) return false;
      if (filterSubject !== "all" && m.subject !== filterSubject) return false;
      if (filterStatus === "unread" && (m.read || m.status === "replied"))
        return false;
      if (filterStatus === "read" && (!m.read || m.status === "replied"))
        return false;
      if (filterStatus === "replied" && m.status !== "replied") return false;
      return true;
    });
  }, [messages, search, filterSubject, filterStatus]);

  const bg = dark ? "bg-gray-900 text-white" : "bg-gray-50 text-gray-900";
  const card = dark ? "bg-gray-800 text-white" : "bg-white text-gray-900";
  const input = dark
    ? "bg-gray-700 border-gray-600 text-white placeholder-gray-400"
    : "bg-white border-gray-200 text-gray-900";
  const muted = dark ? "text-gray-400" : "text-gray-500";

  const fmtDate = (ts) => {
    if (!ts) return "—";
    try {
      const d = ts.toDate ? ts.toDate() : new Date(ts);
      return d.toLocaleDateString("en-GB", {
        day: "numeric",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      });
    } catch {
      return "—";
    }
  };

  return (
    <div className={`min-h-screen ${bg}`}>
      <aside
        className={`hidden lg:flex fixed left-0 top-0 h-full w-64 z-50 flex-col justify-between py-6 shadow-sm border-r ${dark ? "bg-gray-800 border-gray-700" : "bg-white border-slate-200"}`}
      >
        <div>
          <div className="px-6 mb-8 flex items-center gap-3">
            <div className="w-9 h-9 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold">
              <Wallet size={20} />
            </div>
            <span className="font-bold text-lg">Akiba</span>
            <span className="px-2 py-0.5 rounded-full bg-red-100 text-red-700 text-[11px] font-bold">
              ADMIN
            </span>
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
              dark={dark}
            />
            <NavLink
              to="/admin"
              icon={ShieldCheck}
              label="Admin"
              active
              dark={dark}
            />
          </nav>
        </div>
        <div className="mx-4 p-4 rounded-xl bg-blue-100 text-blue-900">
          <div className="flex items-center gap-2 mb-1">
            <Lightbulb size={18} className="text-blue-600" />
            <span className="text-[11px] font-bold uppercase text-blue-600">
              Admin Tip
            </span>
          </div>
          <p className="text-xs text-blue-900">
            Reply within 24h. Mark as Replied so you never double-reply.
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
              <div className="w-9 h-9 bg-red-600 rounded-lg flex items-center justify-center text-white lg:hidden font-bold">
                A
              </div>
              <span className="font-semibold">
                Admin Panel — Welcome, {displayName}
              </span>
            </div>
            <div className="flex items-center gap-4">
              <button
                onClick={toggleDark}
                className="w-9 h-9 rounded-full bg-gray-100 border flex items-center justify-center"
              >
                {dark ? (
                  <Moon size={18} className="text-blue-600" />
                ) : (
                  <Sun size={18} className="text-blue-600" />
                )}
              </button>
              <div className="w-8 h-8 rounded-full bg-red-600 flex items-center justify-center text-white font-bold text-sm">
                {displayName.charAt(0).toUpperCase()}
              </div>
            </div>
          </div>
        </header>

        <main className="pt-16 pb-20 lg:pb-8 px-4 lg:px-8">
          <div className="flex flex-col gap-6 py-6">
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-wider text-red-600 block mb-1">
                Owner Only
              </span>
              <h1 className="text-3xl font-bold">Admin — Contact Inbox</h1>
              <p className={`text-sm ${muted} mt-1`}>
                Messages from /contact. New messages appear instantly, no
                refresh needed.
              </p>
            </div>

            {/* STATS */}
            <section className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className={`${card} rounded-xl p-5 shadow-sm`}>
                <p
                  className={`text-xs ${muted} uppercase flex items-center gap-1`}
                >
                  <Inbox size={14} /> Total Messages
                </p>
                <p className="text-3xl font-bold mt-2">{total}</p>
              </div>
              <div className={`${card} rounded-xl p-5 shadow-sm`}>
                <p
                  className={`text-xs ${muted} uppercase flex items-center gap-1`}
                >
                  <Mail size={14} /> Unread
                </p>
                <p className="text-3xl font-bold mt-2 text-red-600">{unread}</p>
              </div>
              <div className={`${card} rounded-xl p-5 shadow-sm`}>
                <p
                  className={`text-xs ${muted} uppercase flex items-center gap-1`}
                >
                  <CheckCircle2 size={14} /> Replied
                </p>
                <p className="text-3xl font-bold mt-2 text-green-600">
                  {replied}
                </p>
              </div>
              <div className={`${card} rounded-xl p-5 shadow-sm`}>
                <p
                  className={`text-xs ${muted} uppercase flex items-center gap-1`}
                >
                  <Users size={14} /> Users
                </p>
                <p className="text-3xl font-bold mt-2">{usersCount}</p>
                <p className={`text-[11px] ${muted}`}>from users collection</p>
              </div>
            </section>

            {/* FILTERS */}
            <div
              className={`${card} rounded-xl p-4 shadow-sm flex flex-wrap gap-3 items-center`}
            >
              <div
                className={`flex items-center gap-2 px-3 py-2 rounded-lg ${dark ? "bg-gray-700" : "bg-gray-100"} flex-1 min-w-[200px]`}
              >
                <Search size={18} className={muted} />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search name, email, message..."
                  className="bg-transparent outline-none text-sm w-full"
                />
              </div>
              <select
                value={filterSubject}
                onChange={(e) => setFilterSubject(e.target.value)}
                className={`border rounded-lg px-3 py-2 text-sm ${input}`}
              >
                <option value="all">All Subjects</option>
                <option value="statement">M-Pesa Statement Help</option>
                <option value="general">General Inquiry</option>
                <option value="feature">Feature Request</option>
                <option value="partnership">
                  Business / SACCO Partnership
                </option>
                <option value="bug">Bug Report</option>
              </select>
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className={`border rounded-lg px-3 py-2 text-sm ${input}`}
              >
                <option value="all">All Status</option>
                <option value="unread">Unread</option>
                <option value="read">Read</option>
                <option value="replied">Replied</option>
              </select>
            </div>

            {/* INBOX */}
            {loading ? (
              <p className={`${card} p-8 text-center ${muted} rounded-xl`}>
                Loading messages...
              </p>
            ) : filtered.length === 0 ? (
              <div className={`${card} p-10 text-center rounded-xl`}>
                <MessageSquare
                  size={32}
                  className="mx-auto text-blue-600 mb-3"
                />
                <p className="font-semibold">No messages match your filters</p>
                <p className={`text-sm ${muted} mt-1`}>
                  Send a test from /contact to see it here instantly.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-4">
                {filtered.map((m) => {
                  const isExpanded = expandedId === m.id;
                  const status = m.status || (m.read ? "read" : "unread");
                  return (
                    <div
                      key={m.id}
                      className={`${card} rounded-xl p-5 shadow-sm ${!m.read && status !== "replied" ? "border-l-4 border-l-blue-600" : ""}`}
                    >
                      <div className="flex flex-wrap justify-between gap-3 items-start">
                        <div className="min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <p className="font-bold">{m.name || "No name"}</p>
                            <span
                              className={`text-[11px] px-2 py-0.5 rounded-full font-semibold ${status === "replied" ? "bg-green-100 text-green-700" : status === "read" ? "bg-blue-100 text-blue-700" : "bg-red-100 text-red-700"}`}
                            >
                              {status === "replied"
                                ? "Replied"
                                : status === "read"
                                  ? "Read"
                                  : "Unread"}
                            </span>
                            <span
                              className={`text-[11px] px-2 py-0.5 rounded-full ${dark ? "bg-gray-700" : "bg-gray-100"}`}
                            >
                              {SUBJECT_LABELS[m.subject] ||
                                m.subject ||
                                "General"}
                            </span>
                          </div>
                          <a
                            href={`mailto:${m.email}`}
                            className="text-sm text-blue-600 hover:underline break-all"
                          >
                            {m.email}
                          </a>
                          <p className={`text-xs ${muted} mt-1`}>
                            {fmtDate(m.createdAt)}
                          </p>
                        </div>
                        <div className="flex gap-2 shrink-0 flex-wrap">
                          <a
                            href={`mailto:${m.email}?subject=${encodeURIComponent(`Re: ${SUBJECT_LABELS[m.subject] || "Your Akiba message"}`)}&body=${encodeURIComponent(`Hi ${m.name || ""},\n\nThanks for contacting Akiba.\n\n`)}`}
                            onClick={() => markReplied(m.id)}
                            className="px-3 py-1.5 rounded-lg bg-blue-600 text-white text-sm font-medium"
                          >
                            Reply via Email
                          </a>
                          {status !== "replied" && (
                            <button
                              onClick={() => markReplied(m.id)}
                              className="px-3 py-1.5 rounded-lg bg-green-100 text-green-700 text-sm font-medium"
                            >
                              Mark Replied
                            </button>
                          )}
                          <button
                            onClick={() => markRead(m.id, !m.read)}
                            className="px-3 py-1.5 rounded-lg bg-gray-100 text-gray-700 text-sm font-medium flex items-center gap-1"
                          >
                            {m.read ? (
                              <MailOpen size={14} />
                            ) : (
                              <Mail size={14} />
                            )}{" "}
                            {m.read ? "Mark Unread" : "Mark Read"}
                          </button>
                          <button
                            onClick={() => handleDelete(m.id)}
                            className="p-2 rounded-lg bg-red-50 text-red-600"
                            title="Delete"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </div>
                      <p
                        className={`text-sm mt-3 ${isExpanded ? "" : "line-clamp-2"}`}
                      >
                        {m.message}
                      </p>
                      {m.message && m.message.length > 120 && (
                        <button
                          onClick={() =>
                            setExpandedId(isExpanded ? null : m.id)
                          }
                          className="text-sm text-blue-600 font-medium mt-2"
                        >
                          {isExpanded ? "Show less" : "Read full message"}
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </main>
      </div>

      <div
        className={`lg:hidden fixed bottom-0 left-0 right-0 h-16 shadow z-50 ${dark ? "bg-gray-800" : "bg-white"}`}
      >
        <nav className="h-full flex items-center justify-around px-2">
          <Link
            to="/dashboard"
            className="flex flex-col items-center text-gray-500"
          >
            <Home size={22} />
            <span className="text-[11px]">Home</span>
          </Link>
          <Link
            to="/transactions"
            className="flex flex-col items-center text-gray-500"
          >
            <Receipt size={22} />
            <span className="text-[11px]">Money</span>
          </Link>
          <Link
            to="/budgets"
            className="flex flex-col items-center text-gray-500"
          >
            <Wallet size={22} />
            <span className="text-[11px]">Budgets</span>
          </Link>
          <Link
            to="/goals"
            className="flex flex-col items-center text-gray-500"
          >
            <Flag size={22} />
            <span className="text-[11px]">Goals</span>
          </Link>
          <Link
            to="/reports"
            className="flex flex-col items-center text-gray-500"
          >
            <BarChart3 size={22} />
            <span className="text-[11px]">Reports</span>
          </Link>
          <Link
            to="/admin"
            className="flex flex-col items-center text-red-600 font-bold"
          >
            <ShieldCheck size={22} />
            <span className="text-[11px]">Admin</span>
          </Link>
        </nav>
      </div>
    </div>
  );
};

export default Admin;
