import React from "react";
function App() {
  const [textValue, setTextValue] = React.useState("");
  const handleKeyPressed = (event) => {
    console.log("key pressed:", event.key);
    setTextValue(event.target.value);
  };

  return (
    <main>
      <h1>Upper Case Converter</h1>

      <label>Enter any text !</label>
      <input onKeyUp={handleKeyPressed} />

      <p>
        <label>Here is the text in upper case</label>

        {/* This input will need to display the text entered in lower case */}
        <input value={textValue.toUpperCase()} disabled />
      </p>
    </main>
  );
}

export default App;
