import { useMemo, useState } from "react";
import "./styles.css";

export function CurrencyConverter() {
  const [amount, setAmount] = useState(1);
  const [startCurrency, setStartCurrency] = useState("USD");
  const [targetCurrency, setTargetCurrency] = useState("EUR");

  const [open, setOpen] = useState(false);

  const currencies = ["USD", "EUR", "GBP", "JPY"];
  const handleSelectStartCurrency = (e) => {
    setStartCurrency(e.target.value);
  };

  const handleSelectTargetCurrency = (e) => {
    setTargetCurrency(e.target.value);
  };

  const conversion = useMemo(() => {
    const currencyValues = {
      USD: 1,
      EUR: 0.92,
      GBP: 0.78,
      JPY: 156.7,
    };
    const convertedAmount = (
      (currencyValues[targetCurrency] / currencyValues[startCurrency]) *
      amount
    ).toFixed(2);
    return convertedAmount;
  }, [amount, startCurrency, targetCurrency]);

  return (
    <>
      <section className="project-details--section">
        <h3 className="project-details--h3">Build a Currency Converter</h3>
        <details className="project-details--details" open={open} onToggle={(e) => setOpen(e.target.open)}>
          <summary className="project-details--summary">{open ? "Show User Stories" : "View Code"}</summary>
          <pre className="project-details--solution">{`
const { useState, useMemo } = React;

export function CurrencyConverter() {
    const [amount, setAmount] = useState(1)
    const [startCurrency, setStartCurrency] = useState('USD')
    const [targetCurrency, setTargetCurrency] = useState('EUR')

    const currencies = ['USD','EUR','GBP','JPY']
    const handleSelectStartCurrency = (e) => {
        setStartCurrency(e.target.value)
    }

     const handleSelectTargetCurrency = (e) => {
        setTargetCurrency(e.target.value)
    }

    const conversion = useMemo(() => {
        const currencyValues = {
            USD: 1,
            EUR: 0.92,
            GBP: 0.78,
            JPY: 156.7
        }
       const convertedAmount = 
       (currencyValues[targetCurrency] / currencyValues[startCurrency] * amount)
       .toFixed(2)
       
       return convertedAmount
    }, [amount, startCurrency])
    
    return(
        <section>
            <h1>Currency Converter</h1>
            <p>{startCurrency} to {targetCurrency} Conversion</p>
            <input type="number" value={amount} onChange={(e)=> setAmount(Number(e.target.value))}/>
            <label>Start Currency</label>
            <select name="" id="" value={startCurrency} onChange={handleSelectStartCurrency}>
                {currencies.map(currency=>(
                <option value={currency} key={currency}>{currency}</option>
               ))}
            </select>
            <label>Target Currency</label>
            <select name="" id="" value={targetCurrency} onChange={handleSelectTargetCurrency}>
               {currencies.map(currency=>(
                <option value={currency} key={currency}>{currency}</option>
               ))}
            </select>
            <p>Converted Amount: {conversion} {targetCurrency}</p>
        </section>
    )
}`}</pre>
        </details>
        <h4 className="user-stories--h4">User Stories:</h4>
        <ol className="user-stories--list">
          <li className="user-stories--list-text">
            Your <code>CurrencyConverter</code> component should render an{" "}
            <code>input</code> element to accept the amount to be converted
            from.
          </li>
          <li className="user-stories--list-text">
            Your <code>input</code> element should accept numbers.
          </li>
          <li className="user-stories--list-text">
            Your <code>CurrencyConverter</code> component should render two{" "}
            <code>select</code> elements to choose the currency to convert from
            and to.
          </li>
          <li className="user-stories--list-text">
            Your <code>select</code> element should include options for at least{" "}
            <code>USD</code>, <code>EUR</code>, <code>GBP</code>, and{" "}
            <code>JPY</code>. You may use any exchange rate, provided there is
            no one-to-one mapping between the currencies.
          </li>
          <li className="user-stories--list-text">
            Your <code>CurrencyConverter</code> component should memoize the
            calculation of the converted amounts for the from currency such that
            a change in the to <code>select</code> option will not recalculate
            the converted amounts.
          </li>
          <li className="user-stories--list-text">
            Your <code>CurrencyConverter</code> component should render an
            element showing the converted amount in the format{" "}
            <code>XX.XX CCC</code>, where <code>XX.XX</code> is the converted
            amount and <code>CCC</code> is the currency code.
          </li>
          <li className="user-stories--list-text">The converted amount should be rounded to two decimal places.</li>
        </ol>
      </section>

      <section id='currency-converter' className="project">
        <h2 className="project-name">Currency Converter</h2>
        <section id="currency-converter--section">
            <label className="currency-converter__label"><strong className="currency-converter--start-currency">Start Currency</strong></label>
          <select
          className="currency-converter__select"
            name=""
            id=""
            value={startCurrency}
            onChange={handleSelectStartCurrency}
          >
            {currencies.map((currency) => (
              <option value={currency} key={currency}>
                {currency}
              </option>
            ))}
          </select>
          <label className="currency-converter__label"><strong className="currency-converter--target-currency">Target Currency</strong></label>
          <select
          className="currency-converter__select"
            name=""
            id=""
            value={targetCurrency}
            onChange={handleSelectTargetCurrency}
          >
            {currencies.map((currency) => (
              <option value={currency} key={currency}>
                {currency}
              </option>
            ))}
          </select>
          <label className="currency-converter__label">
            <strong className="currency-converter--start-currency">{startCurrency}</strong> to <strong className="currency-converter--target-currency">{targetCurrency}</strong> Conversion
          </label>
          <input
            type="number"
            className="currency-converter__input"
            value={amount}
            onChange={(e) => setAmount(Number(e.target.value))}
          />
          
          <p className="currency-converter__result">
            Converted Amount: <strong className="currency-converter--target-currency">{conversion} {targetCurrency}</strong>
          </p>
        </section>
      </section>
    </>
  );
}
