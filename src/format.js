const currency = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

export const formatCurrency = (n) => currency.format(Math.abs(Number(n) || 0));

export const formatSigned = (n) => {
  const value = Number(n) || 0;
  const sign = value < 0 ? '−' : value > 0 ? '+' : '';
  return `${sign}${currency.format(Math.abs(value))}`;
};

export const formatDate = (iso) => {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' });
};
