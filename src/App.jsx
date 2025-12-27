import Header from "./components/Header.jsx";
import UserInput from "./components/UserInput.jsx";
import Result from "./components/Result.jsx";
import { useState } from "react";

function App() {
  const [userInput, setUserInput] = useState({
    initialInvestment: 10000,
    annualInvestment: 1200,
    expectedReturn: 6,
    duration: 10,
  });
  const validInput = userInput.duration >= 1;

  function handleChange(inputIndentifier, newValue) {
    setUserInput((prevValue) => {
      return {
        ...prevValue,
        [inputIndentifier]: +newValue,
      };
    });
  }
  return (
    <>
      {" "}
      <Header />
      <UserInput userInput={userInput} onChange={handleChange} />
      {!validInput && (
        <p className="center"> Please enter duration greater then zero</p>
      )}
      {validInput && <Result userInput={userInput} />}
    </>
  );
}

export default App;
