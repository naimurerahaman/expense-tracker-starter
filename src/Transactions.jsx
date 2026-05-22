import { useState } from 'react'
import { formatCurrency, formatDate } from './format.js';

const CATEGORY_COLORS = {
  food:          '#d4a574',
  housing:       '#b08550',
  utilities:     '#9cc49a',
  transport:     '#7fb6c7',
  entertainment: '#c79ad4',
  salary:        '#e6d8b8',
  other:         '#9a9489',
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

  const ordered = [...filteredTransactions].sort((a, b) =>
    (b.date || '').localeCompare(a.date || '') || b.id - a.id
  );

  return (
    <div className="transactions">
      <div className="transactions-header">
        <div className="filters">
          <div className="field">
            <label htmlFor="f-type">Type</label>
            <select id="f-type" value={filterType} onChange={(e) => setFilterType(e.target.value)}>
              <option value="all">All types</option>
              <option value="income">Income</option>
              <option value="expense">Expense</option>
            </select>
          </div>
          <div className="field">
            <label htmlFor="f-cat">Category</label>
            <select id="f-cat" value={filterCategory} onChange={(e) => setFilterCategory(e.target.value)}>
              <option value="all">All categories</option>
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {ordered.length === 0 ? (
        <p className="ledger-empty">No entries match this view.</p>
      ) : (
        <table className="ledger">
          <thead>
            <tr>
              <th>Date</th>
              <th>Description</th>
              <th>Category</th>
              <th className="num">Amount</th>
              <th className="actions" aria-label="actions"></th>
            </tr>
          </thead>
          <tbody>
            {ordered.map(t => (
              <tr key={t.id}>
                <td className="col-date">{formatDate(t.date)}</td>
                <td className="col-desc">{t.description}</td>
                <td className="col-cat">
                  <span
                    className="cat-dot"
                    style={{ background: CATEGORY_COLORS[t.category] || 'var(--gold)' }}
                  />
                  {t.category}
                </td>
                <td className={`col-amount ${t.type}`}>
                  {t.type === "income" ? "+" : "−"}{formatCurrency(t.amount)}
                </td>
                <td>
                  <button
                    className="row-delete"
                    onClick={() => {
                      if (window.confirm(`Delete "${t.description}"?`)) {
                        onDelete(t.id);
                      }
                    }}
                  >
                    Strike
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default Transactions;
