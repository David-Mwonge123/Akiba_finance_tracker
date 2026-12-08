import { useState, useMemo, useRef } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { addTransaction } from "../store/transactionsSlice.js";
import {
  LayoutDashboard,
  Receipt,
  Wallet,
  Flag,
  BarChart3,
  Lightbulb,
  Sun,
  Moon,
  Home,
  Bot,
  LogOut,
  X,
  Send,
  Download,
  Upload,
  TrendingUp,
  TrendingDown,
  ArrowDown,
  ArrowUp,
  PiggyBank,
  Calendar,
  Search,
  CheckCircle2,
  Minus,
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
const RANGES = [
  { id: "6m", label: "Last 6 Months" },
  { id: "3m", label: "Last 3 Months" },
  { id: "12m", label: "Last 12 Months" },
  { id: "month", label: "This Month" },
  { id: "all", label: "All Time" },
];
const guessCategory = (details = "") => {
  const d = details.toLowerCase();
  if (
    d.includes("naivas") ||
    d.includes("carrefour") ||
    d.includes("quickmart") ||
    d.includes("chandarana") ||
    d.includes("food") ||
    d.includes("restaurant") ||
    d.includes("kfc") ||
    d.includes("java")
  )
    return "Food";
  if (
    d.includes("kplc") ||
    d.includes("kenya power") ||
    d.includes("rent") ||
    d.includes("landlord") ||
    d.includes("water")
  )
    return "Rent";
  if (
    d.includes("uber") ||
    d.includes("bolt") ||
    d.includes("matatu") ||
    d.includes("fuel") ||
    d.includes("shell") ||
    d.includes("total")
  )
    return "Transport";
  if (d.includes("safaricom") || d.includes("airtime") || d.includes("bundles"))
    return "Transport";
  if (d.includes("salary") || d.includes("payroll")) return "Salary";
  if (d.includes("business") || d.includes("till") || d.includes("paybill"))
    return "Business";
  return "Other";
};
