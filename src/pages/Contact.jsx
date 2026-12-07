import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Wallet,
  User,
  Menu,
  Clock,
  Mail,
  Phone,
  CheckCircle2,
  Send,
  Zap,
  ArrowRight,
  ChevronRight,
  Download,
  PiggyBank,
  ShieldCheck,
  MessageCircle,
} from "lucide-react";

const Contact = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
    sendCopy: true,
  });
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSending(true);
    setTimeout(() => {
      setSending(false);
      setSent(true);
      setForm({
        name: "",
        email: "",
        subject: "",
        message: "",
        sendCopy: true,
      });
      setTimeout(() => setSent(false), 5000);
    }, 800);
  };
};
