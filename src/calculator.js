import React, { useState } from "react";
import { evaluate } from "mathjs";

function Calculator() {
  const [input, setInput] = useState("");

  const handleClick = (value) => {
    setInput((prev) => prev + value);
  };

  const calculate = () => {
    try {
      setInput(evaluate(input).toString());
    } catch {
      setInput("Error");
    }
  };

  const clear = () => {
    setInput("");
  };

  const buttons = [
    "7", "8", "9", "/",
    "4", "5", "6", "*",
    "1", "2", "3", "-",
    "0", ".", "=", "+"
  ];

  return (
    <div className="container">
      <div className="calculator">
        <h2>Calculator</h2>

        <input
          className="display"
          type="text"
          value={input}
          readOnly
        />

        <div className="buttons">
          {buttons.map((btn) => (
            <button
              key={btn}
              className={btn === "=" ? "equal" : ""}
              onClick={() =>
                btn === "="
                  ? calculate()
                  : handleClick(btn)
              }
            >
              {btn}
            </button>
          ))}
        </div>

        <button className="clear" onClick={clear}>
          Clear
        </button>
      </div>
    </div>
  );
}

export default Calculator;