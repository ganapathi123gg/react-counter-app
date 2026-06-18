import { useState } from "react";

function App() {
  const [count, setCount] = useState(0);

  function increase() {
    setCount(count + 1);
  }

  function decrease() {
    setCount(count - 1);
  }

  function reset() {
    setCount(0);
  }

  return (
    <div className="app">

      <div className="counter-card">

        <h1 className="title">
          Counter App
        </h1>

        <p className="subtitle">
          React Practice Project
        </p>

        <div className="count-circle">
          {count}
        </div>

        <div className="buttons">

          <button
            className="btn increase"
            onClick={increase}
          >
            +
          </button>

          <button
            className="btn reset"
            onClick={reset}
          >
            Reset
          </button>

          <button
            className="btn decrease"
            onClick={decrease}
          >
            -
          </button>

        </div>

      </div>

    </div>
  );
}

export default App;