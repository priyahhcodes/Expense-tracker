import { useState } from "react";

function App() {
  const [name, setName] = useState("");
  const [amount, setAmount] = useState("");
  const [list, setList] = useState([]);

  function add() {
    if (name === "" || amount === "") return;
    setList([...list, { name, amount }]);
    setName("");
    setAmount("");
  }

  return (
    <div style={{ width: "300px", margin: "50px auto", textAlign: "center" }}>
      <h2>Expense Tracker</h2>

      <input
        placeholder="Expense name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <br /><br />

      <input
        type="number"
        placeholder="Amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />
      <br /><br />

      <button onClick={add}>Add</button>

      <ul>
        {list.map((item, i) => (
          <li key={i}>{item.name} - ₹{item.amount}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;
