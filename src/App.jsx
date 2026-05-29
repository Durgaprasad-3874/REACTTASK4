import { useState } from "react";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);
  const [darkTheme, setDarkTheme] = useState(false);

  const increment = () => {
    setCount(count + 1);
  };

  const decrement = () => {
    setCount(count - 1);
  };

  const reset = () => {
    setCount(0);
  };

  const toggleTheme = () => {
    setDarkTheme(!darkTheme);
  };

  return (
    <div className={darkTheme ? "container dark" : "container light"}>
      <h1>Counter App</h1>

      <div className="counter">
        <h2>{count}</h2>
      </div>

      <div className="buttons">
        <button className="increment" onClick={increment}>
          Increment
        </button>

        <button className="decrement" onClick={decrement}>
          Decrement
        </button>

        <button className="reset" onClick={reset}>
          Reset
        </button>
      </div>

      <button className="theme-btn" onClick={toggleTheme}>
        Switch to {darkTheme ? "Light" : "Dark"} Theme
      </button>
    </div>
  );
}

export default App;