import { useState } from 'react'

function AddTransaction({ categories, onAdd }) {
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("expense");
  const [category, setCategory] = useState("food");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!description || !amount) return;

    onAdd({
      id: Date.now(),
      description,
      amount,
      type,
      category,
      date: new Date().toISOString().split('T')[0],
    });

    setDescription("");
    setAmount("");
    setType("expense");
    setCategory("food");
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="field">
        <label htmlFor="t-desc">Description</label>
        <input
          id="t-desc"
          type="text"
          placeholder="e.g. dinner at the brasserie"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
      </div>

      <div className="field field-amount">
        <label htmlFor="t-amt">Amount</label>
        <input
          id="t-amt"
          type="number"
          step="0.01"
          placeholder="0.00"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
      </div>

      <div className="field">
        <label htmlFor="t-type">Type</label>
        <select id="t-type" value={type} onChange={(e) => setType(e.target.value)}>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>
      </div>

      <div className="field">
        <label htmlFor="t-cat">Category</label>
        <select id="t-cat" value={category} onChange={(e) => setCategory(e.target.value)}>
          {categories.map(cat => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
      </div>

      <button className="btn-primary" type="submit">Inscribe</button>
    </form>
  );
}

export default AddTransaction;
