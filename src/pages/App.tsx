// Import React and React hooks
import React, { useMemo, useState } from 'react'
// Import the BalanceChart component (line chart of loan balance over time)
import BalanceChart from '../components/BalanceChart'
// Import the ScheduleTable component (detailed amortization table)
import ScheduleTable from '../components/ScheduleTable'

/**
 * amortize()
 * A function that calculates the amortization schedule for a loan.
 * @param amount - total loan amount
 * @param annualRate - annual interest rate in %
 * @param years - loan term in years
 * @param extra - any extra monthly payment the user makes
 */
function amortize(amount:number, annualRate:number, years:number, extra:number){
  const n = years * 12              // total number of months (years * 12)
  const r = annualRate / 12 / 100   // monthly interest rate (convert % to decimal)

  // Monthly base payment (without extra), using amortization formula
  const payment = r === 0 
    ? amount / n 
    : (amount * r) / (1 - Math.pow(1 + r, -n))

  let balance = amount              // remaining loan balance (starts at full loan)
  const rows = []                   // array of schedule rows (one per month)

  // Loop through each month until loan is paid off
  for(let m=1; m<=n && balance>0.01; m++){
    const interest = balance * r                        // interest portion this month
    const principal = payment - interest + extra        // principal portion + extra
    const paid = Math.min(principal, balance)           // can't pay more than balance
    balance = Math.max(0, balance - paid)               // reduce balance
    rows.push({ month: m, payment: payment + extra, interest, principal: paid, balance })
  }

  // For charting: create an array of {month, balance}
  const chart = rows.map(r => ({ month: r.month, balance: r.balance }))

  // Totals across the whole loan
  const totalPaid = rows.reduce((a,b)=>a + b.payment, 0)
  const totalInterest = rows.reduce((a,b)=>a + b.interest, 0)

  // Return everything the UI needs
  return { payment: payment, rows, chart, months: rows.length, totalPaid, totalInterest }
}

/**
 * App Component
 * Main page of the app with inputs, summary, chart, and schedule.
 */
export default function App(){
  // State hooks for user inputs (loan parameters)
  const [amount, setAmount] = useState(20000)   // default loan = $20,000
  const [rate, setRate] = useState(6.5)        // default interest = 6.5%
  const [years, setYears] = useState(5)        // default term = 5 years
  const [extra, setExtra] = useState(0)        // default extra payment = 0

  // Compute amortization result whenever inputs change
  const result = useMemo(() => amortize(amount, rate, years, extra), [amount, rate, years, extra])

  // JSX (UI) returned by the component
  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      {/* Header */}
      <header className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Krishan Loan Planner</h1>
      </header>

      {/* Section 1: Inputs + Summary */}
      <section className="grid md:grid-cols-2 gap-6">
        {/* Input form */}
        <div className="p-4 bg-white rounded-xl shadow space-y-3">
          <h2 className="font-semibold">Inputs</h2>
          {/* Loan amount input */}
          <label className="block text-sm">Amount ($)
            <input type="number" className="mt-1 w-full border rounded px-2 py-1"
              value={amount} onChange={e=>setAmount(parseFloat(e.target.value)||0)} />
          </label>
          {/* Annual interest rate input */}
          <label className="block text-sm">Annual Interest Rate (%)
            <input type="number" step="0.01" className="mt-1 w-full border rounded px-2 py-1"
              value={rate} onChange={e=>setRate(parseFloat(e.target.value)||0)} />
          </label>
          {/* Loan term input */}
          <label className="block text-sm">Term (years)
            <input type="number" className="mt-1 w-full border rounded px-2 py-1"
              value={years} onChange={e=>setYears(parseInt(e.target.value)||0)} />
          </label>
          {/* Extra payment input */}
          <label className="block text-sm">Extra Monthly Payment ($)
            <input type="number" className="mt-1 w-full border rounded px-2 py-1"
              value={extra} onChange={e=>setExtra(parseFloat(e.target.value)||0)} />
          </label>
          <div className="text-xs text-gray-500">All calculations are educational estimates.</div>
        </div>

        {/* Summary box with key figures */}
        <div className="p-4 bg-white rounded-xl shadow">
          <h2 className="font-semibold mb-2">Summary</h2>
          <ul className="text-sm space-y-1">
            <li>Base monthly payment: <b>${result.payment.toFixed(2)}</b></li>
            <li>Total months to payoff: <b>{result.months}</b></li>
            <li>Total paid: <b>${result.totalPaid.toFixed(2)}</b></li>
            <li>Total interest: <b>${result.totalInterest.toFixed(2)}</b></li>
          </ul>
          {/* Chart of balance over time */}
          <div className="mt-4">
            <BalanceChart data={result.chart} />
          </div>
        </div>
      </section>

      {/* Section 2: Amortization table */}
      <section className="p-4 bg-white rounded-xl shadow">
        <h2 className="font-semibold mb-2">Amortization Schedule</h2>
        <ScheduleTable rows={result.rows} />
      </section>

      {/* Footer 👇 here is where the change goes */}
      <footer className="text-center text-xs text-gray-500">
        © 2025 Krishan Loan Planner — built for my portfolio project.
      </footer>
    </div>
  )
}
