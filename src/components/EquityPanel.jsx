import React from 'react'

function KpiCard({ title, value, change, positive }) {
  return (
    <div className="rounded-lg border border-outline/60 bg-neutral-950">
      <div className="px-4 py-3 border-b border-outline/60 flex items-center justify-between text-xs text-neutral-400">
        <span>{title}</span>
        <span className={`font-medium ${positive ? 'text-emerald-400' : 'text-red-400'}`}>{change}</span>
      </div>
      <div className="p-4">
        <div className="text-lg font-semibold">{value}</div>
        <div className="mt-2 h-8 w-full rounded bg-neutral-900" />
      </div>
    </div>
  )
}

export function EquityPanel() {
  const rows = [
    ['Verona Ventures', '$18.9M', '$19.42M', '$109K', '697K', '1.34%'],
    ['Prodigy Investment Manage...', '$41.1M', '$41.04M', '$20K', '$50K', '0.06%'],
    ['Bexley Investment Manage...', '$4.1M', '$4.2M', '$0', '$0', '0%'],
    ['Direct Investments', '$3.29M', '$3.45M', '$0', '$14K', '12.47%'],
  ]

  return (
    <div className="space-y-4">
      <div className="bg-panel rounded-xl shadow-panel border border-outline/50">
        <div className="p-4">
          <div className="text-xs text-neutral-400 uppercase">Portfolio Value</div>
          <div className="text-3xl font-bold">$500.23M</div>
          <div className="text-xs text-neutral-500 mt-1">Today’s Change: <span className="text-emerald-400">+$19k (0.1%)</span> · Last Updated: Mar 10, 09:50:09 PM</div>
        </div>
        <div className="p-4 grid grid-cols-2 md:grid-cols-4 gap-3">
          <KpiCard title="AAKR (YTD)" value="" change="+15.22%" positive />
          <KpiCard title="IRR" value="" change="+72.11%" positive />
          <KpiCard title="3 Years" value="" change="+9.18%" positive />
          <KpiCard title="1 Year" value="" change="-9.20%" positive={false} />
        </div>
      </div>

      
      <div className="bg-panel rounded-xl shadow-panel border border-outline/50">
        <div className="px-4 py-3 border-b border-outline/60 flex items-center gap-3">
          <h3 className="text-sm font-medium text-neutral-300 flex-1">Allocation & Performance</h3>
          <div className="flex items-center gap-2 text-xs">
            <label className="text-neutral-400">Allocation by</label>
            <select className="bg-neutral-900 border border-outline/60 rounded px-2 py-1.5 text-neutral-300">
              <option>Member</option>
            </select>
            <label className="text-neutral-400 ml-2">Distribution by</label>
            <select className="bg-neutral-900 border border-outline/60 rounded px-2 py-1.5 text-neutral-300">
              <option>Account</option>
            </select>
          </div>
        </div>
        <div className="overflow-auto">
          <table className="min-w-[880px] w-full text-sm">
            <thead>
              <tr className="text-neutral-400">
                {['Name','Market Value','Total Cost','Realized P&L','Unrealized P&L','Alloc %'].map(h => (
                  <th key={h} className="font-normal text-xs tracking-wide text-left py-2 px-3">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-outline/60">
              {rows.map((row, i) => (
                <tr key={i} className="hover:bg-neutral-900/40">
                  {row.map((cell, j) => (
                    <td key={j} className="py-3 px-3 text-neutral-200">{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Performance vs Benchmark */}
        <div className="rounded-xl border border-outline/60 bg-neutral-950">
          <div className="px-4 py-3 border-b border-outline/60 flex items-center justify-between">
            <div className="text-xs text-neutral-300">Performance vs Benchmark</div>
            <select className="bg-neutral-900 border border-outline/60 rounded px-2 py-1.5 text-xs text-neutral-300">
              <option>NIFTY 50</option>
            </select>
          </div>
          <div className="p-4">
            <div className="h-40 w-full rounded border border-dashed border-outline/60 relative">
              {/* faux grid lines */}
              <div className="absolute inset-x-2 top-1/4 h-px bg-outline/60" />
              <div className="absolute inset-x-2 top-2/4 h-px bg-outline/60" />
              <div className="absolute inset-x-2 top-3/4 h-px bg-outline/60" />
              {/* faux lines */}
              <svg viewBox="0 0 400 160" className="absolute inset-2 text-emerald-400">
                <polyline fill="none" stroke="currentColor" strokeWidth="2" points="10,110 70,100 130,95 190,85 250,80 310,72 370,65" />
              </svg>
              <svg viewBox="0 0 400 160" className="absolute inset-2 text-yellow-300">
                <polyline fill="none" stroke="currentColor" strokeDasharray="4 4" strokeWidth="2" points="10,130 70,128 130,126 190,124 250,120 310,118 370,115" />
              </svg>
            </div>
            <div className="mt-3 flex items-center gap-4 text-xs">
              <div className="flex items-center gap-2 text-neutral-300"><span className="h-2 w-2 rounded-full bg-emerald-400" /> Performance</div>
              <div className="flex items-center gap-2 text-neutral-300"><span className="h-2 w-2 rounded-full bg-yellow-300" /> Nifty 50</div>
            </div>
          </div>
        </div>

        {/* Benchmark Deviation Analysis */}
        <div className="rounded-xl border border-outline/60 bg-neutral-950">
          <div className="px-4 py-3 border-b border-outline/60 flex items-center justify-between">
            <div className="text-xs text-neutral-300">Benchmark Deviation Analysis</div>
          </div>
          <div className="p-4">
            <div className="h-40 w-full rounded border border-dashed border-outline/60 relative">
              {/* vertical grid */}
              {[...Array(5)].map((_, i) => (
                <div key={i} className="absolute top-2 bottom-2" style={{left: `${(i+1)*16}%`}}>
                  <div className="w-px h-full bg-outline/60" />
                </div>
              ))}
              {/* horizontal grid */}
              {[...Array(4)].map((_, i) => (
                <div key={`h-${i}`} className="absolute inset-x-2" style={{top: `${(i+1)*20}%`}}>
                  <div className="h-px w-full bg-outline/60" />
                </div>
              ))}
              {/* scatter dots */}
              {[{x:10,y:15},{x:25,y:40},{x:35,y:28},{x:50,y:60},{x:65,y:35},{x:78,y:55},{x:90,y:22},{x:95,y:70}].map((p, idx) => (
                <div key={idx} className="absolute h-2 w-2 rounded-full bg-emerald-400" style={{left: `${p.x}%`, top: `${p.y}%`}} />
              ))}
            </div>
          </div>
        </div>
      </div>

      
      {/* Bottom-most section: Allocation by Product Type + P&L by Product Type */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Allocation by Product Type (Donut) */}
        <div className="rounded-xl border border-outline/60 bg-neutral-950">
          <div className="px-4 py-3 border-b border-outline/60 flex items-center justify-between">
            <div className="text-xs text-neutral-300 font-medium">Allocation by Product Type</div>
            <select className="bg-neutral-900 border border-outline/60 rounded px-2 py-1.5 text-xs text-neutral-300">
              <option>Percentage</option>
            </select>
          </div>
          <div className="p-4">
            <div className="relative h-56 flex items-center justify-center">
              <svg viewBox="0 0 200 200" className="h-48 w-48">
                <circle cx="100" cy="100" r="70" strokeWidth="24" stroke="#34d399" fill="none" strokeDasharray="220 440" strokeLinecap="butt" />
                <circle cx="100" cy="100" r="70" strokeWidth="24" stroke="#a78bfa" fill="none" strokeDasharray="132 440" strokeDashoffset="-220" />
                <circle cx="100" cy="100" r="70" strokeWidth="24" stroke="#fcd34d" fill="none" strokeDasharray="88 440" strokeDashoffset="-352" />
                <circle cx="100" cy="100" r="46" fill="#0b0e12" />
              </svg>
              <div className="absolute right-6 text-xs text-neutral-300">Options</div>
            </div>
          </div>
        </div>

        {/* P&L by Product Type (Stacked bars) */}
        <div className="rounded-xl border border-outline/60 bg-neutral-950">
          <div className="px-4 py-3 border-b border-outline/60 flex items-center justify-between">
            <div className="text-xs text-neutral-300 font-medium">P&L by Product Type</div>
            <select className="bg-neutral-900 border border-outline/60 rounded px-2 py-1.5 text-xs text-neutral-300">
              <option>Attribution</option>
              <option>Type</option>
            </select>
          </div>
          <div className="p-4">
            <div className="h-56 w-full rounded border border-dashed border-outline/60 relative p-4">
              <div className="absolute left-4 right-4 top-6 bottom-10 grid grid-cols-4 gap-6 items-end">
                {[
                  {price: 60, fx: 25, income: 15, label: 'Common Stock'},
                  {price: 50, fx: 30, income: 20, label: 'Preference Shares'},
                  {price: 40, fx: 25, income: 15, label: 'Mutual Funds'},
                  {price: 28, fx: 18, income: 12, label: 'Call Options'},
                ].map((b, i) => (
                  <div key={i} className="flex flex-col justify-end items-center gap-1">
                    <div className="w-12">
                      <div className="bg-emerald-500/60" style={{height: `${b.price}%`}} />
                      <div className="bg-cyan-400/70" style={{height: `${b.fx}%`}} />
                      <div className="bg-teal-300/70" style={{height: `${b.income}%`}} />
                    </div>
                    <div className="text-[10px] text-neutral-400 text-center leading-tight">{b.label}</div>
                  </div>
                ))}
              </div>
              <div className="absolute left-1/2 -translate-x-1/2 bottom-2 flex items-center gap-4 text-xs">
                <div className="flex items-center gap-2 text-neutral-300"><span className="h-2 w-2 rounded-full bg-emerald-500/70" /> Price</div>
                <div className="flex items-center gap-2 text-neutral-300"><span className="h-2 w-2 rounded-full bg-cyan-400/70" /> FX</div>
                <div className="flex items-center gap-2 text-neutral-300"><span className="h-2 w-2 rounded-full bg-teal-300/70" /> Income</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Final row: Market Cap Allocation + Performance Extremes */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Market Cap Allocation (treemap style) */}
        <div className="rounded-xl border border-outline/60 bg-neutral-950">
          <div className="px-4 py-3 border-b border-outline/60 flex items-center justify-between">
            <div className="text-xs text-neutral-300 font-medium">Market Cap Allocation</div>
          </div>
          <div className="p-4">
            <div className="relative h-64 w-full rounded border border-neutral-800 overflow-hidden">
              <div className="absolute inset-y-0 left-0 w-1/2 bg-emerald-300/30 flex items-center justify-center">
                <div className="text-center text-xs text-neutral-100">
                  <div className="font-medium">Large Cap</div>
                  <div>50.00%</div>
                </div>
              </div>
              <div className="absolute inset-y-0 left-1/2 w-1/2">
                <div className="h-1/2 bg-emerald-300/40 flex items-center justify-center">
                  <div className="text-center text-xs text-neutral-100">
                    <div className="font-medium">Mid Cap</div>
                    <div>30.00%</div>
                  </div>
                </div>
                <div className="h-1/2 bg-emerald-300/20 flex items-center justify-center">
                  <div className="text-center text-xs text-neutral-100">
                    <div className="font-medium">Small Cap</div>
                    <div>20.00%</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Performance Extremes */}
        <div className="rounded-xl border border-outline/60 bg-neutral-950">
          <div className="px-4 py-3 border-b border-outline/60 flex items-center justify-between">
            <div className="text-xs text-neutral-300 font-medium">Performance Extremes</div>
            <select className="bg-neutral-900 border border-outline/60 rounded px-2 py-1.5 text-xs text-neutral-300">
              <option>Top 10</option>
            </select>
          </div>
          <div className="p-0 overflow-auto">
            <table className="min-w-[520px] w-full text-sm">
              <thead>
                <tr className="text-neutral-400">
                  {['Security Name','Returns','Market Value','Avg. Cost'].map(h => (
                    <th key={h} className="font-normal text-xs tracking-wide text-left py-2 px-4">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-outline/60">
                {[
                  ['NVIDIA Corp.','80.49%','$1.25M','$—'],
                  ['Tesla Inc.','43.92%','$876.54K','$—'],
                  ['Apple Inc.','35.22%','$1.36M','$—'],
                  ['Microsoft Corp.','31.25%','$1.57M','$—'],
                  ['Amazon.com Inc.','28.5%','$987.65K','$—'],
                  ['Alphabet Inc.','26.45%','$876.54K','$—'],
                  ['Meta Platforms Inc.','23.45%','$765.43K','$—'],
                  ['Taiwan Semiconductor','21.88%','$654.32K','$—'],
                  ['Netflix Inc.','21.1%','$543.21K','$—'],
                  ['Adobe Inc.','20.2%','$432.1K','$—'],
                ].map((r,i) => (
                  <tr key={i} className="hover:bg-neutral-900/40">
                    <td className="py-2 px-4 text-neutral-200">{r[0]}</td>
                    <td className="py-2 px-4 text-emerald-400">{r[1]}</td>
                    <td className="py-2 px-4 text-neutral-200">{r[2]}</td>
                    <td className="py-2 px-4 text-neutral-400">{r[3]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}


