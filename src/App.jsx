// `https://api.frankfurter.app/latest?amount=100&from=EUR&to=USD`

import axios from "axios";
import { useEffect, useState } from "react";

export default function App() {
  const [inputValue, setInputValue] = useState(1);
  const [fromSelectValue, setFromSelectValue] = useState("EUR");
  const [toSelectValue, setToSelectValue] = useState("USD");
  const [outputvalue, setOutputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    setIsLoading(true);

    axios
      .get(
        `https://api.frankfurter.app/latest?amount=${inputValue}&from=${fromSelectValue}&to=${toSelectValue}`
      )
      .then((res) => setOutputValue(res.data.rates[toSelectValue]))
      .catch((rej) => console.log("error", rej))
      .finally(() => setIsLoading(false));
    if (fromSelectValue === toSelectValue) return setOutputValue(inputValue);
  }, [inputValue, fromSelectValue, toSelectValue]);

  return (
    <div>
      <input
        type="text"
        value={inputValue}
        onChange={(e) => setInputValue(+e.target.value)}
      />
      <select
        value={fromSelectValue}
        onChange={(e) => setFromSelectValue(e.target.value)}
        disabled={isLoading}
      >
        <option value="USD">USD</option>
        <option value="EUR">EUR</option>
        <option value="CAD">CAD</option>
        <option value="INR">INR</option>
      </select>
      <select
        value={toSelectValue}
        onChange={(e) => setToSelectValue(e.target.value)}
        disabled={isLoading}
      >
        <option value="USD">USD</option>
        <option value="EUR">EUR</option>
        <option value="CAD">CAD</option>
        <option value="INR">INR</option>
      </select>
      <p>{isLoading ? "Loading..." : `${outputvalue} ${toSelectValue}`}</p>
    </div>
  );
}
