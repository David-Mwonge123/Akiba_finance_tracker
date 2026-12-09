import { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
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
