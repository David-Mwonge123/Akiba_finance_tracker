# Akiba — Personal Finance Tracker for Kenya
**Live Demo:**  https://finance-tracker-khaki-two.vercel.app

## Description

Akiba is a web app that helps Kenyans track, budget, and save their money in one place.

It connects everyday M-Pesa life to real financial planning. Users can log income and expenses, import their Safaricom M-Pesa statement as a CSV, set monthly budgets per category (Food, Transport, Rent, Airtime, etc.), create savings goals (Emergency Fund, Buy New Phone, Land, Car), and see reports on income, spending, and savings rate.

The app has a built-in AI Assistant (powered by Google Gemini) on every page. You can ask it in plain English, e.g. "Which budget is over?", "How much left for Food?", "Which goal is closest?", or type "Add lunch 500" and it will ask you to confirm before saving the transaction.

Akiba works on mobile and desktop, in light and dark mode, and syncs all data to Firebase in real time.

## Problem Statement

Most Kenyans earn and spend through M-Pesa, but they have no simple way to see where the money goes.

Common problems:
- Money disappears by end-month with no record of what it was spent on.
- M-Pesa SMS receipts pile up, but are never turned into a budget or report.
- People want to save for a goal (emergency fund, phone, land) but have no tool to track progress.
- Existing budgeting apps are built for banks and cards, not for M-Pesa, Chama, SACCO, Fuliza, and Kenyan payday cycles.

Akiba solves this by making M-Pesa the centre of the app: import a statement, auto-categorise it, compare it to budgets, track goals, and export a clean CSV for KRA.

## Business Rationale / Features

Akiba is built for the Kenyan market, not copied from a foreign finance app.

### Core Features

- **Dashboard** — Total balance, income, expenses, savings rate, top spending, recent transactions, and next goal milestone.
- **Transactions** — Add, edit, delete income / expenses. Categories: Food, Transport, Airtime, Entertainment, Shopping, Rent, Salary, Business + custom categories. Methods: M-Pesa, Cash, Bank, Card.
- **M-Pesa CSV Import** — Import a Safaricom M-Pesa statement CSV. Duplicates are auto-skipped by receipt number. Categories are auto-guessed from details (Naivas - Food, Uber/Bolt - Transport, KPLC - Rent/Utilities, Salary - Salary).
- **Budgets** — Monthly budget per category, with spent / remaining, progress bar, Over Budget and Warning alerts. Cannot create a budget for a future month. One budget per category per month.
- **Savings Goals** — Create a goal with target, already saved, deadline, and colour. Add money (top-up), withdraw, edit, delete. Progress %, status, and next milestone shown.
- **Reports** — Last 3 / 6 / 12 months, This Month, or All Time. Total income, expenses, net savings, savings rate, monthly cash-flow chart, and category breakdown table. Export to CSV.
- **AI Assistant (Gemini)** — Page-scoped chatbot on Dashboard, Transactions, Budgets, Goals, Reports, and Settings. Answers from your real data first (vague matching, e.g. "new phone" finds "Buy New Phone"), then uses Gemini for general advice. Can parse "Add lunch 500" and asks for Confirm before saving — it never saves without permission.
- **Settings** — Profile (name, M-Pesa number), M-Pesa Express & Daraja toggles (STK Push, SMS Parse, Fuliza Alert, M-Shwari Sweep), Quick Security (Biometric, PIN, 2FA on KSh 10,000+), Salary & Chama Cycles (payday 20th / 25th / 28th / 1st), KRA Tax CSV Export, and Clear All Data (Danger Zone).
- **Authentication** — Email + Password and Sign in with Google (Firebase Auth).
- **Dark Mode** — Saved per device in `localStorage`.



## Technologies Used

**Area - Technology** 
- Frontend - React (Vite), React Router, Redux Toolkit 
- Styling - Tailwind CSS 
- Icons - Lucide React 
- Backend / Database - Firebase Firestore 
- Authentication - Firebase Auth (Email/Password + Google) 
- AI - Google Gemini API (`gemini-3.8-flash`) 
- Build Tool - Vite 
- Deployment - Vercel (live site) + GitHub 


## How to Run It On Your Computer

### 1. Requirements

- Node.js (v18 or higher)
- npm
- A Firebase project (free)
- A Google Gemini API key (free)

### 2. Clone the project

```bash
git clone https://github.com/David-Mwonge123/Akiba_finance_tracker
```
cd akiba 

### 3. Install Dependencies
npm install
code . 

### Run locally
npm run dev

### Push to GitHub
- git add .
- git commit -m "Add Akiba app"
- git branch -M main
- git remote add origin ```https://github.com/David-Mwonge123/Akiba_finance_tracker``
- git push -u origin main

### For later updates
- git add .
- git commit -m "Describe what you changed"
- git push

## Desktop Responsive
![Desktop View](images/Desktop.png)

## Mobile Responsive
![Mobile View](images/Mobile.png)

## Author
- David Mwonge
- GitHub: ``` https://github.com/David-Mwonge123/Akiba_finance_tracker ```
- Project: Akiba — Personal Finance Tracker for Kenya