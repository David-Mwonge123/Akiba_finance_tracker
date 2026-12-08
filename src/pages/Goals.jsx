import { useState, useMemo } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import {
  addGoal,
  deleteGoal,
  editGoal,
  addMoneyToGoal,
  withdrawFromGoal,
  getGoalProgress,
  getGoalStatus,
} from "../store/goalsSlice.js";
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
  Plus,
  Shield,
  Laptop,
  Umbrella,
  Landmark,
  Car,
  TrendingUp,
  Calendar,
  PiggyBank,
  Target,
  Minus,
} from "lucide-react";
