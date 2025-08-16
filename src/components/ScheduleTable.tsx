
import React from 'react'

type Row = { month:number, payment:number, interest:number, principal:number, balance:number }
export default function ScheduleTable({ rows }:{ rows: Row[] }){
  return (
    <div className="overflow-auto max-h-80 border rounded">
      <table className="w-full text-sm">
        <thead className="bg-gray-100 sticky top-0">
          <tr>
            <th className="text-left p-2">Month</th>
            <th className="text-right p-2">Payment</th>
            <th className="text-right p-2">Interest</th>
            <th className="text-right p-2">Principal</th>
            <th className="text-right p-2">Balance</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(r => (
            <tr key={r.month} className="border-t">
              <td className="p-2">{r.month}</td>
              <td className="p-2 text-right">${r.payment.toFixed(2)}</td>
              <td className="p-2 text-right">${r.interest.toFixed(2)}</td>
              <td className="p-2 text-right">${r.principal.toFixed(2)}</td>
              <td className="p-2 text-right">${r.balance.toFixed(2)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
