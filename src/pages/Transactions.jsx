import { useState, useRef } from "react";
import { useSelector, useDispatch } from "react-redux";
import { addTransaction, deleteTransaction } from "../store/transactionsSlice";

const E = {
  plus: "\u{2795}",
  search: "\u{1F50D}",
  upload: "\u{1F4E4}",
  download: "\u{1F4E5}",
  trash: "\u{1F5D1}",
  money: "\u{1F4B0}",
  food: "\u{1F374}",
  car: "\u{1F697}",
  home: "\u{1F3E0}",
  phone: "\u{1F4F1}",
  fun: "\u{1F3AC}",
  health: "\u{1F3E5}",
  shop: "\u{1F6CD}",
  other: "\u{1F4BC}",
};
const CATEGORIES = [
  "Food",
  "Transport",
  "Rent",
  "Airtime",
  "Entertainment",
  "Health",
  "Shopping",
  "Salary",
  "Business",
  "Other",
];
const Transactions = () => {
  const transactions = useSelector((state) => state.transactions.list);
  const dispatch = useDispatch();
  const fileRef = useRef(null);

  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState("");
  const [filterType, setFilterType] = useState("all");
  const [filterCat, setFilterCat] = useState("all");
  const [form, setForm] = useState({
    description: "",
    amount: "",
    category: "Food",
    type: "expense",
    date: new Date().toISOString().split("T")[0],
  });
  const [importMsg, setImportMsg] = useState("");

  // Search & Filter
  const filtered = transactions
    .filter((t) => {
      const matchesSearch =
        t.description.toLowerCase().includes(search.toLowerCase()) ||
        t.category.toLowerCase().includes(search.toLowerCase());
      const matchesType = filterType === "all" || t.type === filterType;
      const matchesCat = filterCat === "all" || t.category === filterCat;
      return matchesSearch && matchesType && matchesCat;
    })
    .slice()
    .reverse();

  const totalIncome = transactions
    .filter((t) => t.type === "income")
    .reduce((s, t) => s + Number(t.amount), 0);
  const totalExpenses = transactions
    .filter((t) => t.type === "expense")
    .reduce((s, t) => s + Number(t.amount), 0);

  const handleAdd = (e) => {
    e.preventDefault();
    if (!form.description || !form.amount) return;
    dispatch(
      addTransaction({ ...form, id: Date.now(), amount: Number(form.amount) }),
    );
    setForm({
      description: "",
      amount: "",
      category: "Food",
      type: "expense",
      date: new Date().toISOString().split("T")[0],
    });
    setShowForm(false);
  };
};
