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
