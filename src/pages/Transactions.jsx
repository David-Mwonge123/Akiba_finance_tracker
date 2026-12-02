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
