import { useState, useMemo } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { addBudget, deleteBudget, editBudget } from "../store/budgetsSlice.js";
import { addCustomCategory } from "../store/transactionsSlice.js";
import {
  selectSpentForCategory,
  getBudgetStatus,
} from "../store/budgetsSlice.js";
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
  Pencil,
  Trash2,
  AlertTriangle,
  CheckCircle2,
} from "lucide-react";
