# FinTrack – Smart Expense Tracker

## Project Overview

FinTrack is a browser-based Expense Tracker built using **Vanilla JavaScript (ES6)**.

The goal of this project is to help you practice and demonstrate core JavaScript skills including:

- JavaScript fundamentals
- DOM manipulation
- Event handling
- Arrays and objects
- LocalStorage
- Object-Oriented Programming (OOP)
- Async/Await and API integration
- Modular JavaScript structure

This project is designed as an **internship assignment** to build real-world development experience.

---

## Features

### 1. Transaction Management

Users should be able to:

- Add a transaction
  - Amount
  - Type (Income / Expense)
  - Category
  - Note
  - Date
- View all transactions
- Edit a transaction
- Delete a transaction

---

### 2. Financial Summary

The application should display:

- Total Income
- Total Expense
- Current Balance

The summary must update automatically when transactions change.

---

### 3. Data Persistence

- Store transactions in **LocalStorage**
- Data should remain after page refresh

---

### 4. Filter and Search

Users should be able to:

- Filter transactions by:
  - All
  - Income
  - Expense
- Search by category or note
- Sort transactions by:
  - Date
  - Amount

---

### 5. Formatting

- Display readable date format
- Format currency using:

```js
Intl.NumberFormat;
```

---

### Folder Responsibilities

**models/**

- Data structures (Transaction, Budget, etc.)

**services/**

- API calls
- LocalStorage handling

**ui/**

- DOM rendering
- Event handling

**utils/**

- Helper functions
- Formatting utilities

---

## Development Requirements

- Use ES6 Modules (`import` / `export`)
- Avoid unnecessary global variables
- Keep code clean and well organized
- Use meaningful variable and function names
- Separate logic into appropriate folders
- Follow consistent formatting and indentation

---

## UI Requirements

The interface should be simple, clean, and user-friendly.

### Required Components

- Transaction Form
  - Amount
  - Type (Income / Expense)
  - Category
  - Note
  - Date

- Summary Section
  - Total Income
  - Total Expense
  - Current Balance

- Transaction List
- Edit and Delete buttons for each transaction
- Empty state message (when no transactions exist)
- Basic input validation

---

## UI Specification (Multi-Page)

This project should be built with a **multi-page UI**.  
Each “page” can be a separate section that is shown/hidden using JavaScript.

### Navigation (Required)

Add a top navbar or sidebar:

**Option A: Top Navbar**

- Dashboard
- Transactions
- Add / Edit Transaction
- Reports
- Settings

**Option B: Sidebar**

- Dashboard
- Transactions
- Add Transaction
- Reports
- Settings

---

## Page 1: Dashboard (Home)

### Purpose

Provide a quick overview of the user’s finances.

### UI Components

- **Summary Cards**
  - Total Income
  - Total Expense
  - Balance
- **Recent Transactions** (last 5–10)
- **Quick Action**
  - “+ Add Transaction” button (navigates to Add Transaction page)

### Layout Example

---

## Page 2: Transactions (List + Manage)

### Purpose

View and manage all transactions.

### UI Components

- **Filter Controls**
  - Type filter: All / Income / Expense
- **Search**
  - Search by category or note
- **Sort**
  - Sort by Date (latest/oldest)
  - Sort by Amount (high/low)
- **Transactions List/Table**
  - Amount, Type, Category, Note, Date
  - Actions: Edit / Delete

### Layout Example

---

## Page 3: Add / Edit Transaction (Form)

### Purpose

Create a new transaction or update an existing one.

### Form Fields (Required)

- Amount (number)
- Type (Income / Expense)
- Category (text or dropdown)
- Note (optional)
- Date (date picker)
- (Optional) Currency selector

### Buttons

- Save
- Cancel (go back to Transactions)

### Behavior

- If opened for editing, the form must be **prefilled** with selected transaction data.

---

## Page 4: Reports (Insights)

### Purpose

Analyze transactions.

### UI Components (Required)

- **Category Summary**
  - Total spent per category (Expense categories)
- **Monthly Summary**
  - Group totals by month (Income/Expense)

### Optional (Bonus)

- Simple chart (Chart.js or custom)
- Top 3 expense categories
