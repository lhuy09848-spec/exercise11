import React, { useState } from "react";

function Calculator() {
  const [first, setFirst] = useState("");
  const [second, setSecond] = useState("");
  const [operator, setOperator] = useState("+");
  const [result, setResult] = useState("");

  const compute = () => {
    const a = Number(first);
    const b = Number(second);
    let res = 0;

    switch (operator) {
      case "+":
        res = a + b;
        break;
      case "-":
        res = a - b;
        break;
      case "*":
        res = a * b;
        break;
      case "/":
        res = b !== 0 ? a / b : "Error";
        break;
      default:
        break;
    }

    setResult(res);
  };

  return (
    <div>
      <h2>Calculator</h2>

      <div>
        <label>First: </label>
        <input
          type="number"
          value={first}
          onChange={(e) => setFirst(e.target.value)}
        />
      </div>

      <div>
        <label>Second: </label>
        <input
          type="number"
          value={second}
          onChange={(e) => setSecond(e.target.value)}
        />
      </div>

      <div>
        <label>Operator: </label>
        <select
          value={operator}
          onChange={(e) => setOperator(e.target.value)}
        >
          <option value="+">+</option>
          <option value="-">-</option>
          <option value="*">*</option>
          <option value="/">/</option>
        </select>
      </div>

      <button onClick={compute}>Compute</button>

      <div>
        <label>Result: </label>
        <input type="text" value={result} readOnly />
      </div>
    </div>
  );
}

export default Calculator;