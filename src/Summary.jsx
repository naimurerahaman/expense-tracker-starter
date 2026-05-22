import { formatCurrency } from './format.js';

function Summary({ totalIncome, totalExpenses, balance }) {
  const isNegative = balance < 0;
  const [whole, cents] = formatCurrency(balance).replace('$', '').split('.');

  return (
    <section className="balance-hero reveal reveal-1">
      <div>
        <div className="balance-eyebrow">
          {isNegative ? 'Deficit on hand' : 'Net balance on hand'}
        </div>
        <div className={`balance-figure${isNegative ? ' is-negative' : ''}`}>
          <span className="currency">{isNegative ? '−$' : '$'}</span>
          <span>{whole}</span>
          <span className="cents">.{cents}</span>
        </div>
      </div>

      <div className="balance-flows">
        <div className="flow-row in">
          <span className="glyph">↑</span>
          <span className="label">Income received</span>
          <span className="amount">{formatCurrency(totalIncome)}</span>
        </div>
        <div className="flow-row out">
          <span className="glyph">↓</span>
          <span className="label">Expenses paid</span>
          <span className="amount">{formatCurrency(totalExpenses)}</span>
        </div>
      </div>
    </section>
  );
}

export default Summary;
