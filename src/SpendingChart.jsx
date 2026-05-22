import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { formatCurrency } from './format.js';

const CATEGORY_COLORS = {
  food:          '#d4a574',
  housing:       '#b08550',
  utilities:     '#9cc49a',
  transport:     '#7fb6c7',
  entertainment: '#c79ad4',
  salary:        '#e6d8b8',
  other:         '#9a9489',
};

function ChartTooltip({ active, payload }) {
  if (!active || !payload?.length) return null;
  const { name, value } = payload[0].payload;
  return (
    <div className="chart-tooltip">
      <div className="name">{name}</div>
      <div className="tabular">{formatCurrency(value)}</div>
    </div>
  );
}

function SpendingChart({ transactions }) {
  const data = Object.entries(
    transactions
      .filter(t => t.type === 'expense')
      .reduce((acc, t) => {
        acc[t.category] = (acc[t.category] || 0) + Number(t.amount);
        return acc;
      }, {})
  )
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value);

  if (data.length === 0) {
    return <p className="chart-empty">No expenses recorded — the ledger awaits.</p>;
  }

  return (
    <ResponsiveContainer width="100%" height={320}>
      <BarChart data={data} margin={{ top: 16, right: 8, left: 0, bottom: 8 }}>
        <CartesianGrid strokeDasharray="2 4" vertical={false} />
        <XAxis
          dataKey="name"
          tickLine={false}
          axisLine={false}
          tick={{ fontSize: 10.5, fill: 'rgba(245,239,230,0.55)', letterSpacing: '0.12em' }}
          tickFormatter={(v) => v.toUpperCase()}
        />
        <YAxis
          tickLine={false}
          axisLine={false}
          tickFormatter={(v) => `$${v}`}
          tick={{ fontSize: 10.5, fill: 'rgba(245,239,230,0.45)' }}
          width={56}
        />
        <Tooltip
          content={<ChartTooltip />}
          cursor={{ fill: 'rgba(212, 165, 116, 0.06)' }}
        />
        <Bar dataKey="value" radius={[2, 2, 0, 0]} maxBarSize={64}>
          {data.map((entry) => (
            <Cell key={entry.name} fill={CATEGORY_COLORS[entry.name] || '#d4a574'} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}

export default SpendingChart;
