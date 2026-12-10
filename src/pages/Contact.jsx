import { useState } from "react";
import { Link } from "react-router-dom";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../firebase.js";
import {
  Wallet,
  Clock,
  Mail,
  Phone,
  CheckCircle2,
  Send,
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
  const [sendError, setSendError] = useState("");

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    setSendError("");
    try {
      await addDoc(collection(db, "contactMessages"), {
        name: form.name.trim(),
        email: form.email.trim(),
        subject: form.subject,
        message: form.message.trim(),
        sendCopy: form.sendCopy,
        createdAt: serverTimestamp(),
      });
      setSent(true);
      setForm({
        name: "",
        email: "",
        subject: "",
        message: "",
        sendCopy: true,
      });
      setTimeout(() => setSent(false), 5000);
    } catch (err) {
      console.error("Contact send failed:", err);
      setSendError("Could not send. Check internet and try again.");
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md shadow-sm">
        <div className="h-16 max-w-7xl mx-auto px-4 lg:px-8 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-lg bg-blue-600 flex items-center justify-center text-white">
              <Wallet size={22} />
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-bold text-xl">Akiba</span>
              <span className="text-[11px] text-green-700 font-semibold uppercase tracking-wider">
                Kenya
              </span>
            </div>
          </Link>
          <nav className="hidden md:flex items-center gap-2 text-sm text-gray-600">
            <Link
              to="/"
              className="px-3 py-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg"
            >
              Home
            </Link>
            <Link to="/features" className="px-2 py-1 hover:text-black">
              Features
            </Link>
            <Link to="/how-it-works" className="px-2 py-1 hover:text-black">
              How It Works
            </Link>
            <Link to="/about" className="px-2 py-1 hover:text-black">
              About
            </Link>
            <Link to="/contact" className="px-2 py-1 hover:text-black">
              Contact
            </Link>
          </nav>
          <div className="flex items-center gap-3">
            <Link to="/login" className="hidden sm:block text-sm font-medium">
              Login
            </Link>
            <Link
              to="/signup"
              className="px-4 py-2 rounded-lg bg-blue-600 text-white text-sm font-medium hover:bg-blue-700"
            >
              Get Started
            </Link>
          </div>
        </div>
      </header>
      <main className="pt-24 lg:pt-28">
        <section className="max-w-7xl mx-auto px-4 lg:px-8 pt-4 pb-8 text-center">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white shadow-sm text-xs font-semibold tracking-wider uppercase">
            <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse" />
            Get In Touch | Nairobi Support Desk
          </span>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mt-4">
            We'd Love to Hear From You!
          </h1>
          <p className="mt-3 text-gray-600 text-lg max-w-2xl mx-auto">
            Questions about your M-Pesa statement, partnerships, or feature
            ideas? Our Nairobi team is here to help.
          </p>
          <div className="flex flex-wrap justify-center gap-3 mt-5">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-100 text-blue-700 text-sm font-medium">
              <Clock size={16} /> We reply within 24 hours
            </span>
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white shadow-sm text-sm">
              <ShieldCheck size={16} className="text-blue-600" /> Zero PIN
              Request Policy
            </span>
          </div>
        </section>
        <section className="max-w-7xl mx-auto px-4 lg:px-8 pb-12">
          <div className="grid lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 flex flex-col gap-6">
              <div className="bg-white rounded-2xl p-6 shadow-sm">
                <div className="flex items-center justify-between">
                  <h2 className="font-bold text-lg flex items-center gap-2">
                    <MessageCircle size={20} className="text-blue-600" /> Direct
                    Channels
                  </h2>
                  <span className="text-xs text-blue-600 bg-blue-100 px-2 py-1 rounded-full font-semibold">
                    Active Now
                  </span>
                </div>

                <div className="space-y-4 mt-5">
                  <div className="flex gap-4 p-3 rounded-lg bg-gray-50">
                    <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center text-blue-600 shrink-0">
                      <Mail size={20} />
                    </div>
                    <div>
                      <span className="text-xs uppercase tracking-wider text-gray-500 font-medium">
                        Email Desk
                      </span>
                      <a
                        href="mailto:support@akiba.co.ke"
                        className="block font-semibold text-blue-600 hover:underline"
                      >
                        support@akiba.co.ke
                      </a>
                      <a
                        href="mailto:hello@akiba.co.ke"
                        className="block text-sm text-gray-500"
                      >
                        hello@akiba.co.ke
                      </a>
                    </div>
                  </div>

                  <div className="flex gap-4 p-3 rounded-lg bg-gray-50">
                    <div className="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center text-green-600 shrink-0">
                      <Phone size={20} />
                    </div>
                    <div>
                      <span className="text-xs uppercase tracking-wider text-gray-500 font-medium">
                        Phone & WhatsApp
                      </span>
                      <a
                        href="tel:+254712345678"
                        className="block font-semibold font-mono"
                      >
                        +254 712 345 678
                      </a>
                      <span className="text-sm text-gray-500 font-mono">
                        +254 20 790 0000 (Landline)
                      </span>
                    </div>
                  </div>

                  <div className="flex gap-4 p-3 rounded-lg bg-gray-50">
                    <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center text-gray-700 shrink-0">
                      <Clock size={20} />
                    </div>
                    <div className="flex-1">
                      <span className="text-xs uppercase tracking-wider text-gray-500 font-medium">
                        Support Hours (EAT)
                      </span>
                      <div className="flex justify-between text-sm mt-1">
                        <span className="font-medium">Mon – Fri:</span>
                        <span className="font-mono text-gray-500">
                          8:00 AM – 6:00 PM
                        </span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="font-medium">Saturday:</span>
                        <span className="font-mono text-gray-500">
                          9:00 AM – 2:00 PM
                        </span>
                      </div>
                      <div className="flex justify-between text-sm text-gray-400">
                        <span>Sunday:</span>
                        <span>Emergency SMS only</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-md">
                <div className="flex flex-col sm:flex-row justify-between gap-2 pb-4">
                  <div>
                    <h2 className="text-2xl font-bold">Send Us a Message</h2>
                    <p className="text-gray-500 text-sm mt-1">
                      Fill this out and we'll get right back to you.
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gray-100 text-gray-500 text-xs self-start">
                    <span className="w-2 h-2 rounded-full bg-blue-600" />
                    Response in 24h
                  </span>
                </div>

                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium block mb-1">
                        Full Name <span className="text-red-600">*</span>
                      </label>
                      <input
                        required
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Your Full Name"
                        className="w-full px-4 py-2.5 rounded-lg bg-gray-50 border border-transparent focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium block mb-1">
                        Email Address <span className="text-red-600">*</span>
                      </label>
                      <input
                        required
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="Your email address"
                        className="w-full px-4 py-2.5 rounded-lg bg-gray-50 border border-transparent focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-sm font-medium block mb-1">
                      Inquiry Subject <span className="text-red-600">*</span>
                    </label>
                    <select
                      required
                      name="subject"
                      value={form.subject}
                      onChange={handleChange}
                      className="w-full px-4 py-2.5 rounded-lg bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-600 appearance-none cursor-pointer"
                    >
                      <option value="">Select an inquiry topic...</option>
                      <option value="statement">
                        M-Pesa Statement Upload Help
                      </option>
                      <option value="general">General Inquiry</option>
                      <option value="feature">Feature Request</option>
                      <option value="partnership">
                        Business / SACCO Partnership
                      </option>
                      <option value="bug">Bug Report / Technical Issue</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-sm font-medium flex justify-between mb-1">
                      <span>
                        Your Message <span className="text-red-600">*</span>
                      </span>
                      <span className="text-xs text-gray-400">
                        {form.message.length} / 800
                      </span>
                    </label>
                    <textarea
                      required
                      maxLength={800}
                      rows={5}
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Tell us how we can help with you..."
                      className="w-full p-4 rounded-lg bg-gray-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600 resize-y"
                    />
                  </div>

                  <label className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer">
                    <input
                      type="checkbox"
                      name="sendCopy"
                      checked={form.sendCopy}
                      onChange={handleChange}
                      className="w-4 h-4 accent-blue-600"
                    />
                    Send me a copy of this message to my email
                  </label>

                  <button
                    type="submit"
                    disabled={sending}
                    className="w-full py-3 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold flex items-center justify-center gap-2 disabled:opacity-60"
                  >
                    <Send size={20} /> {sending ? "Sending..." : "Send Message"}
                  </button>

                  {sendError && (
                    <div className="p-4 rounded-lg bg-red-50 text-red-700 text-sm">
                      {sendError}
                    </div>
                  )}

                  {sent && (
                    <div className="p-4 rounded-lg bg-green-50 text-green-800 flex gap-3">
                      <CheckCircle2
                        size={22}
                        className="text-green-600 shrink-0"
                      />
                      <div>
                        <p className="font-semibold">Message Sent!</p>
                        <p className="text-sm">
                          Asante sana! We've received your note. We'll reply
                          within 24 hours to the email you provided.
                        </p>
                      </div>
                    </div>
                  )}

                  <p className="text-center text-xs text-gray-500 flex items-center justify-center gap-1">
                    <ShieldCheck size={16} className="text-green-600" />
                    Protected under Kenyan Data Protection Act.
                  </p>
                </form>
              </div>
            </div>
          </div>
        </section>
        <section className="max-w-7xl mx-auto px-4 lg:px-8 pb-16">
          <div className="bg-white rounded-2xl p-6 sm:p-8">
            <div className="flex flex-col md:flex-row justify-between gap-4 mb-6">
              <div>
                <span className="text-xs text-green-600 font-bold uppercase tracking-wider">
                  Self-Serve Fast Track
                </span>
                <h2 className="text-2xl font-bold mt-1">
                  Frequently Asked Questions
                </h2>
                <p className="text-gray-500">
                  Immediate answers to the most common queries.
                </p>
              </div>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="p-6 rounded-xl bg-gray-50">
                <div className="w-10 h-10 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center">
                  <Download size={22} />
                </div>
                <h3 className="font-bold text-lg mt-3">
                  How do I get my M-Pesa statement?
                </h3>
                <p className="text-sm text-gray-600 mt-2">
                  Dial *334# or open the M-Pesa App, go to My Account -
                  Statements, and request an encrypted PDF sent to your
                  Safaricom email.
                </p>
              </div>
              <div className="p-6 rounded-xl bg-gray-50">
                <div className="w-10 h-10 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center">
                  <PiggyBank size={22} />
                </div>
                <h3 className="font-bold text-lg mt-3">Is Akiba free?</h3>
                <p className="text-sm text-gray-600 mt-2">
                  Yes! Every Kenyan gets free M-Pesa parsing, categorization,
                  and budget alerts.
                </p>
              </div>
              <div className="p-6 rounded-xl bg-gray-50">
                <div className="w-10 h-10 rounded-lg bg-red-100 text-red-600 flex items-center justify-center">
                  <ShieldCheck size={22} />
                </div>
                <h3 className="font-bold text-lg mt-3">
                  Will you ever ask for my PIN?
                </h3>
                <p className="text-sm text-gray-600 mt-2">
                  Never. Akiba will NEVER ask for your M-Pesa PIN, Safaricom
                  OTP, or banking passwords. Statements are read-only for
                  clients.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <footer className="bg-white border-t">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 py-10 grid md:grid-cols-3 gap-8">
          <div>
            <p className="font-bold text-xl flex items-center gap-2">
              <Wallet size={20} /> Akiba
            </p>
            <p className="text-sm text-gray-600 mt-2">
              Built for M-Pesa, No Bank Required.
            </p>
          </div>
          <div>
            <h4 className="font-bold">Product</h4>
            <ul className="text-sm text-gray-600 space-y-1 mt-2">
              <li>
                <Link to="/features">Features</Link>
              </li>
              <li>
                <Link to="/how-it-works">How It Works</Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold">Company</h4>
            <ul className="text-sm text-gray-600 space-y-1 mt-2">
              <li>
                <Link to="/about">About Us</Link>
              </li>
              <li>Contact</li>
            </ul>
          </div>
        </div>
        <p className="text-center text-xs text-gray-500 pb-6">
          © 2026 Akiba - Made with pride in Kenya
        </p>
      </footer>
    </div>
  );
};

export default Contact;
