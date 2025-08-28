"use client";
import { useEffect, useState } from "react";

export default function Home() {

  const currencyCodes = ["USD", "EUR", "GBP", "JPY", "EGP", "SAR", "AED"];
  const [amount, setAmount] = useState("1");
  const [fromCurrency, setFromCurrency] = useState("USD");
  const [toCurrency, setToCurrency] = useState("EUR");
  const [rate, setRate] = useState(0);
  const GITHUB_URL = "https://github.com/ibrahim8ismael/currency-change-api"; // replace with your repo

  // Fetch the rate from the API
  useEffect(() => {
    async function fetchData() {
      try {
        const response = await fetch(`https://api.frankfurter.app/latest?amount=${encodeURIComponent(amount)}&from=${encodeURIComponent(fromCurrency)}&to=${encodeURIComponent(toCurrency)}`);
        if (!response.ok) throw new Error("Request failed");
        const data = await response.json();
        const value = data && data.rates ? data.rates[toCurrency] : undefined;
        setRate(typeof value === "number" && Number.isFinite(value) ? value : 0);
      } catch (_) {
        setRate(0);
      }
    }

    // Check if the amount is valid
    const numericAmount = Number(amount);
    if (!fromCurrency || !toCurrency) {
      setRate(0);
      return;
    }
    if (!Number.isFinite(numericAmount) || numericAmount <= 0) {
      setRate(0);
      return;
    }
    if (fromCurrency === toCurrency) {
      setRate(numericAmount);
      return;
    }
    fetchData();
  }, [amount, fromCurrency, toCurrency]);
  

  // Swap the from and to currencies
  function handleSwap() {
    const temp = fromCurrency;
    setFromCurrency(toCurrency);
    setToCurrency(temp);
  }


  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-slate-100 flex items-center justify-center p-6">
      <div className="w-full max-w-xl">
        <div className="rounded-2xl bg-slate-900/60 ring-1 ring-white/10 shadow-xl backdrop-blur p-6 md:p-8">
          <h1 className="text-2xl md:text-3xl font-semibold tracking-tight">Currency converter</h1>
          <p className="mt-1 text-sm text-slate-300">Convert between popular currencies instantly.</p>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="col-span-1">
              <label htmlFor="amount" className="block text-sm font-medium text-slate-300">Amount</label>
              <input
                id="amount"
                inputMode="decimal"
                type="text"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="1.00"
                className="mt-2 w-full rounded-lg bg-slate-800/60 ring-1 ring-white/10 px-4 py-2.5 text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/60"
              />
            </div>

            <div className="grid grid-cols-[1fr_auto_1fr] gap-2 md:gap-3 items-end">
              <div>
                <label htmlFor="from" className="block text-sm font-medium text-slate-300">From</label>
                <select
                  id="from"
                  value={fromCurrency}
                  onChange={(e) => setFromCurrency(e.target.value)}
                  className="mt-2 w-full rounded-lg bg-slate-800/60 ring-1 ring-white/10 px-4 py-2.5 text-slate-100 focus:outline-none focus:ring-2 focus:ring-cyan-400/60"
                >
                  {currencyCodes.map((code) => (
                    <option key={code} value={code}>{code}</option>
                  ))}
                </select>
              </div>

              <button
                type="button"
                onClick={handleSwap}
                aria-label="Swap currencies"
                className="mb-0.5 inline-flex items-center justify-center self-end h-[42px] md:h-[44px] rounded-lg px-3 bg-cyan-500/20 text-cyan-300 ring-1 ring-cyan-400/20 hover:bg-cyan-500/30 active:scale-[0.98] transition"
              >
                ⇄
              </button>

              <div>
                <label htmlFor="to" className="block text-sm font-medium text-slate-300">To</label>
                <select
                  id="to"
                  value={toCurrency}
                  onChange={(e) => setToCurrency(e.target.value)}
                  className="mt-2 w-full rounded-lg bg-slate-800/60 ring-1 ring-white/10 px-4 py-2.5 text-slate-100 focus:outline-none focus:ring-2 focus:ring-cyan-400/60"
                >
                  {currencyCodes.map((code) => (
                    <option key={code} value={code}>{code}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div className="mt-6 rounded-xl bg-slate-800/50 ring-1 ring-white/10 p-4">
            <div className="text-sm text-slate-300">Rate</div>
            <div className="mt-1 text-slate-100">
              1 {fromCurrency} ≈ {rate.toFixed(4)} {toCurrency}
            </div>
            <div className="mt-4 text-sm text-slate-300">Converted amount</div>
            <div className="mt-1 text-2xl md:text-3xl font-semibold text-slate-50">
              {rate.toLocaleString(undefined, { maximumFractionDigits: 4 })} {toCurrency}
            </div>
          </div>
        </div>
      </div>
      <a
        href={GITHUB_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="View source code on GitHub"
        className="fixed bottom-4 right-4 inline-flex items-center gap-2 rounded-full bg-slate-900/80 ring-1 ring-white/10 px-4 py-2 text-slate-200 hover:bg-slate-800/90 shadow-lg backdrop-blur transition"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          width="20"
          height="20"
          className="fill-current"
          aria-hidden="true"
        >
          <path d="M12 2C6.48 2 2 6.58 2 12.26c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.49 0-.24-.01-.87-.01-1.71-2.78.62-3.37-1.37-3.37-1.37-.46-1.2-1.12-1.52-1.12-1.52-.92-.64.07-.63.07-.63 1.02.07 1.55 1.07 1.55 1.07.9 1.57 2.36 1.12 2.94.86.09-.67.35-1.12.63-1.38-2.22-.26-4.55-1.14-4.55-5.08 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.31.1-2.73 0 0 .84-.27 2.75 1.05a9.3 9.3 0 0 1 2.5-.34c.85 0 1.71.12 2.5.34 1.91-1.32 2.75-1.05 2.75-1.05.55 1.42.2 2.47.1 2.73.64.72 1.03 1.63 1.03 2.75 0 3.95-2.33 4.81-4.56 5.07.36.32.68.95.68 1.92 0 1.38-.01 2.49-.01 2.83 0 .27.18.6.69.49A10 10 0 0 0 22 12.26C22 6.58 17.52 2 12 2Z"/>
        </svg>
        <span className="text-sm font-medium">Get code</span>
      </a>
    </main>
  );
}
