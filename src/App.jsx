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
    { id: 4, description: "Freelance Work", amount: "800", type: "expense", category: "salary", date: "2025-01-05" },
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
    setTransactions([...transactions, transaction]);
  };

  const deleteTransaction = (id) => {
    setTransactions(transactions.filter(t => t.id !== id));
  };

  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'long', month: 'long', day: 'numeric', year: 'numeric',
  });

  return (
    <div className="app">
      <header className="masthead">
        <div>
          <div className="masthead-wordmark">
            <span>The Ledger</span>
            <span>·</span>
            <span>Vol. MMXXVI</span>
          </div>
          <h1 className="masthead-title">
            A private <em>almanac</em><br />of income &amp; expense.
          </h1>
        </div>
        <div className="masthead-meta">
          <strong>Folio I</strong>
          {today}
        </div>
      </header>

      <Summary
        totalIncome={totalIncome}
        totalExpenses={totalExpenses}
        balance={balance}
      />

      <div className="section-label reveal reveal-2">
        <span className="ord">i.</span>
        <span>Allocation by Category</span>
      </div>
      <div className="card spending-chart reveal reveal-2">
        <SpendingChart transactions={transactions} />
      </div>

      <div className="section-label reveal reveal-3">
        <span className="ord">ii.</span>
        <span>Record an Entry</span>
      </div>
      <div className="card add-transaction reveal reveal-3">
        <AddTransaction categories={categories} onAdd={addTransaction} />
      </div>

      <div className="section-label reveal reveal-4">
        <span className="ord">iii.</span>
        <span>The Ledger</span>
      </div>
      <div className="reveal reveal-4">
        <Transactions
          transactions={transactions}
          categories={categories}
          onDelete={deleteTransaction}
        />
      </div>

      <footer className="colophon">
        <span>Set in <em>Fraunces</em> &amp; DM Sans</span>
        <span>{transactions.length} entries · No. {String(transactions.length).padStart(4, '0')}</span>
      </footer>
    </div>
  );
}

export default App
