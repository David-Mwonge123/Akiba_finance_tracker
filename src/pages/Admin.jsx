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