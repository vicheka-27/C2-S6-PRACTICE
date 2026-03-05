import React from "react";

function App() {
  const [aValue, setAValue] = React.useState("");
  const [bValue, setBValue] = React.useState("");
  const [result, setResult] = React.useState("");
  const [isError, setIsError] = React.useState(false);

  const onA = (event) => {
    console.log("A key:", event.key);
    setAValue(event.target.value);
  };

  const onB = (event) => {
    console.log("B key:", event.key);
    setBValue(event.target.value);
  };

  const onCompute = () => {
    const numberA = Number(aValue);
    const numberB = Number(bValue);

    if (aValue.trim() === "" || bValue.trim() === "" || Number.isNaN(numberA) || Number.isNaN(numberB)) {
      setResult("Please enter valid numbers");
      setIsError(true);
      return;
    }

    setResult(String(numberA + numberB));
    setIsError(false);
  };

  return (
    <main>
      <h1>Calculator</h1>

      <label>A =</label>
      <input onKeyUp={onA} />

      <label>B =</label>
      <input onKeyUp={onB} />

      <label>A + B =</label>

      {/* When Compute buton is clicked, this input display the sum of the 2 numbers, or the error message in RED */}
      <input disabled value={result} style={{ color: isError ? "red" : "#e5d9f1" }} />
      <button onClick={onCompute}>Compute</button>
    </main>
  );
}

export default App;
