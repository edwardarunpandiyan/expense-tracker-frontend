import React, { useEffect, useState } from 'react';

const API_URL = 'https://expense-tracker-backend-tlkc.onrender.com';
// const API_URL = 'https://fatless-jutta-noncontiguous.ngrok-free.dev';

function App() {
  const [expenses, setExpenses] = useState([]);
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');

  // Load expenses from backend
  useEffect(() => {
    fetch(API_URL + '/expenses')
      .then((res) => res.json())
      .then((data) => setExpenses(data))
      .catch((err) => console.log(err));
  }, []);

  // Add expense
  const addExpense = async () => {
    if (!title || !amount) return alert('Enter both title and amount');

    await fetch(API_URL + '/expenses', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, amount: parseFloat(amount) }),
    });

    setExpenses([...expenses, { title, amount: parseFloat(amount) }]);
    setTitle('');
    setAmount('');
  };

  // Delete expense
  const deleteExpense = async (index) => {
    await fetch(`${API_URL}/expenses/${index}`, { method: 'DELETE' });

    const newList = expenses.filter((_, idx) => idx !== index);
    setExpenses(newList);
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>Expense Tracker</h2>

      {/* Input Fields */}
      <div style={styles.inputContainer}>
        <input
          type="text"
          placeholder="Expense title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={styles.input}
        />

        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          style={styles.input}
        />

        <button onClick={addExpense} style={styles.addButton}>
          Add
        </button>
      </div>

      {/* List of Expenses */}
      <ul style={styles.list}>
        {expenses.map((exp, idx) => (
          <li key={idx} style={styles.listItem}>
            <span>
              {exp.title} — ₹{exp.amount}
            </span>
            <button
              onClick={() => deleteExpense(idx)}
              style={styles.deleteButton}
            >
              X
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

// Basic CSS styles
const styles = {
  container: { padding: 20, maxWidth: 500, margin: 'auto' },
  heading: { textAlign: 'center' },
  inputContainer: { display: 'flex', gap: 10, marginBottom: 20 },
  input: { flex: 1, padding: 10 },
  addButton: {
    padding: '10px 20px',
    background: 'green',
    color: '#fff',
    border: 'none',
    cursor: 'pointer',
  },
  list: { listStyle: 'none', padding: 0 },
  listItem: {
    padding: 10,
    background: '#f4f4f4',
    marginBottom: 10,
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  deleteButton: {
    background: 'red',
    color: '#fff',
    padding: '5px 10px',
    border: 'none',
    cursor: 'pointer',
  },
};

export default App;
