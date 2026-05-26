import { useState } from 'react'
import { formatMoney } from './utils/money.js'

const formatDate = (iso) => {
  const [year, month, day] = iso.split('-').map(Number);
  return new Date(year, month - 1, day).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
};

function Transactions({ transactions, categories, onDelete }) {
  const [filterType, setFilterType] = useState("all");
  const [filterCategory, setFilterCategory] = useState("all");

  let filteredTransactions = transactions;
  if (filterType !== "all") {
    filteredTransactions = filteredTransactions.filter(t => t.type === filterType);
  }
  if (filterCategory !== "all") {
    filteredTransactions = filteredTransactions.filter(t => t.category === filterCategory);
  }

  return (
    <>
      <div className="filter-row">
        <div className="field select">
          <select value={filterType} onChange={(e) => setFilterType(e.target.value)}>
            <option value="all">All types</option>
            <option value="income">Income only</option>
            <option value="expense">Expense only</option>
          </select>
        </div>
        <div className="field select">
          <select value={filterCategory} onChange={(e) => setFilterCategory(e.target.value)}>
            <option value="all">All categories</option>
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>
      </div>

      {filteredTransactions.length === 0 ? (
        <div className="ledger">
          <div className="ledger-empty">No entries match these filters.</div>
        </div>
      ) : (
        <ul className="ledger">
          {filteredTransactions.map(t => (
            <li key={t.id} className="ledger-row">
              <span className="row-date">{formatDate(t.date)}</span>
              <span className="row-desc">
                <span className={`row-marker ${t.type === 'income' ? 'in' : 'out'}`} aria-hidden="true" />
                <span className="row-desc-text">{t.description}</span>
              </span>
              <span className="row-cat">{t.category}</span>
              <span className={`row-amount ${t.type === 'income' ? 'in' : 'out'}`}>
                {t.type === 'income' ? '+' : '−'}${formatMoney(t.amount)}
              </span>
              <button
                className="row-delete"
                aria-label={`Delete ${t.description}`}
                onClick={() => {
                  if (window.confirm(`Delete "${t.description}"?`)) {
                    onDelete(t.id);
                  }
                }}
              >
                ×
              </button>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

export default Transactions;
