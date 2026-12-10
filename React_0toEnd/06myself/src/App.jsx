import React, { useState } from "react";
import Input from "./components/Input";

import useCurrencyInfo from "./Hooks/useCurrencyInfo";

function App() {
  const [amount, setAmount] = useState(0);
  const [from, setFrom] = useState("usd");
  const [to, setTo] = useState("inr");
  const [changedAmount, setChangedAmount] = useState();

  const currInfo = useCurrencyInfo(from);
//  console.log(currInfo);

  const options = Object.keys(currInfo);

  const convert = () => {
    setChangedAmount(amount * currInfo[to]);
  };

  return (
    <div className="max-w-full min-h-screen text-white flex justify-center items-center  bg-black">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          convert()
        }}
      >
        <div className="min-w-100 p-10 bg-zinc-800">
          <h1 className="text-center text-2xl p-4 font-medium text-orange-400">
            Currency Converter
          </h1>
          <div className="m-5 relative ">
            <Input
              label={from}
              amount={amount}
              onAmountChange = {(amount)=>setAmount(amount)}
              onCurrencyChange = {(from)=>setFrom(from)}
              currencyOptions={options}
            />
            <button className="px-2 w-fit absolute left-33 top-23 bg-orange-400 rounded-xl">
              swap
            </button>
            <Input
              label={to}
              amount={changedAmount}
              onAmountChange = {(changeAmount)=>setAmount(changeAmount)}
              onCurrencyChange={(to) => setTo(to)}
              amountDisable    
              currencyOptions={options}
            />
          </div>
        </div>
        <button>Convert {from} se {to}</button>
      </form>
    </div>
  );
}

export default App;
