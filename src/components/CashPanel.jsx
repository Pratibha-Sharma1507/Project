import React from 'react';

const months = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
];

const transactionsData = [
  ['21-Jan-2025','Coupon','HDFC Bank','Out Flow','$1M'],
  ['21-Jan-2025','Coupon','Apple Inc.','Out Flow','$1M'],
  ['21-Jan-2025','Coupon','NTPC Ltd.','In Flow','$1M'],
  ['21-Jan-2025','Coupon','Apple Inc.','Out Flow','$1M'],
  ['21-Jan-2025','Coupon','NTPC Ltd.','In Flow','$1M'],
  ['21-Jan-2025','Coupon','NTPC Ltd.','In Flow','$1M'],
  ['15-Feb-2025','Dividend','HDFC Bank','In Flow','$500k'],
  ['10-Mar-2025','Principal Repayment','ICICI Bonds','In Flow','$2.4M'],
  ['09-Apr-2025','Interest Payment','SBI NCD','In Flow','$750k'],
  ['28-May-2025','Capital Call','Kotak PE Fund','Out Flow','$1.2M'],
];

export function PortfolioTransactions() {
  return (
    <div className="space-y-6">
      {/* Sparkline Strip */}
      <div className="w-full overflow-auto">
        <div className="min-w-[640px] grid grid-cols-12 gap-3">
          {months.map((m, i) => (
            <div key={m} className="flex flex-col items-center gap-2">
              <div className="h-24 w-full rounded-md bg-neutral-900 border border-outline/60 relative flex items-end justify-center">
                <div
                  className="w-1.5 rounded-lg bg-purple-400"
                  style={{ height: `${30 + ((i * 29) % 60)}%` }}
                />
                <div className="absolute top-2 right-2 h-2 w-2 rounded-full bg-purple-400" />
              </div>
              <span className="text-[10px] text-neutral-400">{m}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Transactions Table */}
      <div className="w-full overflow-auto">
        <table className="min-w-[720px] w-full text-sm">
          <thead>
            <tr className="text-neutral-400">
              {['Date of Payment','Type of Transaction','Instruments','Directions','Total Cost'].map(h => (
                <th key={h} className="font-normal text-xs tracking-wide text-left py-2 px-3">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-outline/60">
            {transactionsData.map((row, idx) => (
              <tr key={idx} className="hover:bg-neutral-900/40">
                {row.map((cell, i) => (
                  <td key={i} className="py-3 px-3 text-neutral-200">{cell}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>

        {/* Pagination & Results per page */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 mt-4 text-xs text-neutral-400">
          <div className="flex items-center gap-2">
            <button className="h-8 w-8 rounded-md border border-outline/60 hover:bg-neutral-900">⟨</button>
            <div className="flex items-center gap-1">
              {[1,2,3,4].map(n => (
                <button
                  key={n}
                  className={`h-8 w-8 rounded-md border border-outline/60 ${n===1?'bg-neutral-800 text-white':'hover:bg-neutral-900'}`}
                >
                  {n}
                </button>
              ))}
            </div>
            <button className="h-8 w-8 rounded-md border border-outline/60 hover:bg-neutral-900">⟩</button>
          </div>
          <div className="flex items-center gap-2">
            <span>Results per page:</span>
            <select className="bg-neutral-900 border border-outline/60 rounded-md px-2 py-1.5 text-xs text-neutral-300">
              <option>10</option>
              <option>20</option>
              <option>50</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  )
}
