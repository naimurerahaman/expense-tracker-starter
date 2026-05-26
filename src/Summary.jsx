import { formatMoney } from './utils/money.js'

function Summary({ totalIncome, totalExpenses, balance }) {
  const negative = balance < 0;
  const savingsRate = totalIncome > 0 ? ((balance / totalIncome) * 100).toFixed(1) : null;

  return (
    <>
      <div className="hero">
        <p className="hero-label">Net balance</p>
        <h1 className={`hero-amount ${negative ? 'negative' : ''}`}>
          {negative && <span className="hero-sign">−</span>}
          <span className="hero-currency">$</span>
          {formatMoney(Math.abs(balance))}
        </h1>
        <div className="hero-meta">
          {savingsRate !== null && (
            <>
              <span>
                <strong>{savingsRate}%</strong> savings rate
              </span>
              <span className="hero-meta-sep">·</span>
            </>
          )}
          <span>current period</span>
        </div>
      </div>

      <div className="flow-row">
        <div className="flow-card inflow">
          <div className="flow-card-head">
            <span className="flow-icon" aria-hidden="true">↗</span>
            <span className="flow-label">Inflow</span>
          </div>
          <p className="flow-amount">
            <span className="flow-amount-sign">+</span>${formatMoney(Math.abs(totalIncome))}
          </p>
        </div>
        <div className="flow-card outflow">
          <div className="flow-card-head">
            <span className="flow-icon" aria-hidden="true">↘</span>
            <span className="flow-label">Outflow</span>
          </div>
          <p className="flow-amount">
            <span className="flow-amount-sign">−</span>${formatMoney(Math.abs(totalExpenses))}
          </p>
        </div>
      </div>
    </>
  );
}

export default Summary;
