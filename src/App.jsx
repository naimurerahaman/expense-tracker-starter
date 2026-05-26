import { useState } from 'react'
import './App.css'
import Summary from './Summary.jsx'
import AddTransaction from './AddTransaction.jsx'
import Transactions from './Transactions.jsx'
import SpendingChart from './SpendingChart.jsx'

function App() {
  const [transactions, setTransactions] = useState([
    { id: 1, description: "Salary", amount: "5000", type: "income", category: "salary", date: "2025-01-01" },
    { id: 2, description: "Rent", amount: "1200", type: "expense", category: "housing", date: "2025-01-02" },
    { id: 3, description: "Groceries", amount: "150", type: "expense", category: "food", date: "2025-01-03" },
    { id: 4, description: "Freelance Work", amount: "800", type: "income", category: "salary", date: "2025-01-05" },
    { id: 5, description: "Electric Bill", amount: "95", type: "expense", category: "utilities", date: "2025-01-06" },
    { id: 6, description: "Dinner Out", amount: "65", type: "expense", category: "food", date: "2025-01-07" },
    { id: 7, description: "Gas", amount: "45", type: "expense", category: "transport", date: "2025-01-08" },
    { id: 8, description: "Netflix", amount: "15", type: "expense", category: "entertainment", date: "2025-01-10" },
  ]);

  const categories = ["food", "housing", "utilities", "transport", "entertainment", "salary", "other"];

  const totalIncome = transactions
    .filter(t => t.type === "income")
    .reduce((sum, t) => sum + Number(t.amount), 0);

  const totalExpenses = transactions
    .filter(t => t.type === "expense")
    .reduce((sum, t) => sum + Number(t.amount), 0);

  const balance = totalIncome - totalExpenses;

  const addTransaction = (transaction) => {
    setTransactions(prev => [...prev, transaction]);
  };

  const deleteTransaction = (id) => {
    setTransactions(prev => prev.filter(t => t.id !== id));
  };

  return (
    <div className="app">
      <header className="brand-bar">
        <div className="brand">
          <span className="brand-mark" aria-hidden="true" />
          vault.fi
        </div>
        <span className="status">
          <span className="status-dot" aria-hidden="true" />
          live ledger
        </span>
      </header>

      <Summary
        totalIncome={totalIncome}
        totalExpenses={totalExpenses}
        balance={balance}
      />

      <section className="section">
        <div className="section-head">
          <h2 className="section-title">Spend constellation</h2>
          <span className="section-eyebrow">by category</span>
        </div>
        <SpendingChart transactions={transactions} />
      </section>

      <section className="section">
        <div className="section-head">
          <h2 className="section-title">Log an entry</h2>
          <span className="section-eyebrow">new transaction</span>
        </div>
        <AddTransaction categories={categories} onAdd={addTransaction} />
      </section>

      <section className="section">
        <div className="section-head">
          <h2 className="section-title">Ledger</h2>
          <span className="section-eyebrow">{transactions.length} entries</span>
        </div>
        <Transactions
          transactions={transactions}
          categories={categories}
          onDelete={deleteTransaction}
        />
      </section>
    </div>
  );
}

export default App
