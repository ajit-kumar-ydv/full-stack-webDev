import React from "react";

function Input(
  label,
  amount,
  onAmountChange,
  onCurrencyChange,
  currencyOptions = [],
  selectCurrency = "usd",
  amountDisable = false,
  currencyDisable=false
) {
  //console.log("label",label)
  return (
    <div className="border rounded-lg border-2px p-2 m-3 flex justify-between bg-slate-500  ">
      <div className="flex flex-col p-2 gap-4 text-left">
        <label >
          {label.label}
        </label>
        <input min={0}
          className="outline-none"
          type="number"
          value={amount}
          disabled={amountDisable}
          onChange={(e)=> onAmountChange && onAmountChange(Number(e.target.value))}
        />
      </div>
      <div className="flex flex-col p-2 gap-4 text-right">
        <label >
          {label.label}
        </label>
        <select
          disabled={currencyDisable}
          className="bg-slate-400 p-1 rounded-lg"
          value={selectCurrency}
          onChange={(e)=> onCurrencyChange && onCurrencyChange(e.target.value)}
        >
          {
            currencyOptions.map((currency) => {
              <option key={currency} value={currency} > {currency}</option>
              })
          }
          
        </select>
      </div>
    </div>
  );
}

export default Input;
