import React from 'react'
import {
  PieChart, Pie, Cell, ResponsiveContainer,
  BarChart, Bar, XAxis, YAxis, Tooltip, Legend
} from 'recharts'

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

export function FixedIncomePanel() {
  const rows = [
    ['Verona Ventures', '$18.9M', '$19.42M', '$109K', '697K', '1.34%'],
    ['Prodigy Investment Manage...', '$41.1M', '$41.04M', '$20K', '$50K', '0.06%'],
    ['Bexley Investment Manage...', '$4.1M', '$4.2M', '$0', '$0', '0%'],
    ['Direct Investments', '$3.29M', '$3.45M', '$0', '$14K', '12.47%'],
  ]

  const statistics = [
    ['Annual Income', '11.75', '10.5', '↑'],
    ['Average Year To Maturity', '7.2', '6.8', '↑'],
    ['Average Price', '102.5', '101.3', '↑'],
    ['Average Coupon', '3.5', '3.2', '↑'],
    ['Average YTM', '2.8', '2.5', '↑'],
    ['Average Duration', '5.4', '5.1', '↑'],
    ['Information Ratio', '0.45', '0.4', '↑'],
    ['Convexity', '0.12', '0.1', '↑'],
    ['Value At Risk (VaR)', '1.5', '1.3', '↑'],
    ['Credit Spread', '0.25', '0.2', '↑'],
  ]

  const performanceExtremes = [
    ['ICICI Prudential Corporate Bond Fund', '21.78%', '$60'],
    ['Blacksoil India Credit Fund', '17.29%', '$10'],
    ['Emerging India Credit Opportunities Fund I', '2.87%', '$60'],
    ['DSP BSE Liquid Rate ETF', '1.66%', '$10'],
    ['HDFC Bank FD', '6.75%', '$40'],
    ['Axis Bank FD', '6.87%', '$60'],
    ['IndusInd Bank FD', '7.19%', '$10'],
    ['USA Bonds, Bills 0% 10Jul2025, USD', '4.9%', '$10'],
    ['Kotak Mahindra Bank FD', '8.56%', '$30'],
    ['SBI Corporate Bond Fund', '8.32%', '$40'],
  ]

  // Donut Chart Data
  const subAssetData = [
    { name: 'Equity', value: 35 },
    { name: 'Debt', value: 30 },
    { name: 'Options', value: 30 },
  ]
  const COLORS = ['#A8E6CF', '#FFD3B6', '#D6A2E8']

  // Bar Chart Data
  const issuerData = [
    { name: 'REC LTD.', Price: 1200000, FX: 400000, Income: 200000 },
    { name: 'NABARD', Price: 950000, FX: 350000, Income: 150000 },
    { name: 'NTPC', Price: 870000, FX: 280000, Income: 130000 },
    { name: 'Barclays', Price: 450000, FX: 180000, Income: 100000 },
  ]

  return (
    <div className="space-y-4">
      {/* Portfolio Value */}
      <div className="bg-panel rounded-xl shadow-panel border border-outline/50">
        <div className="p-4">
          <div className="text-xs text-neutral-400 uppercase">FixedIncome Value</div>
          <div className="text-3xl font-bold">$500.23M</div>
          <div className="text-xs text-neutral-500 mt-1">
            Today’s Change: <span className="text-emerald-400">+$19k (0.1%)</span> · Last Updated: Mar 10, 09:50:09 PM
          </div>
        </div>
        <div className="p-4 grid grid-cols-2 md:grid-cols-4 gap-3">
          <KpiCard title="AAKR (YTD)" value="" change="+15.22%" positive />
          <KpiCard title="IRR" value="" change="+72.11%" positive />
          <KpiCard title="3 Years" value="" change="+9.18%" positive />
          <KpiCard title="1 Year" value="" change="-9.20%" positive={false} />
        </div>
      </div>

      {/* Allocation & Performance */}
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

      {/* Statistics + Performance Extremes */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Statistics */}
        <div className="rounded-xl border border-outline/60 bg-neutral-950">
          <div className="px-4 py-3 border-b border-outline/60 text-xs text-neutral-300 font-medium">Statistics</div>
          <div className="overflow-auto">
            <table className="min-w-[400px] w-full text-sm">
              <thead>
                <tr className="text-neutral-400">
                  <th className="font-normal text-xs py-2 px-4 text-left">Name</th>
                  <th className="font-normal text-xs py-2 px-4 text-left">Portfolio</th>
                  <th className="font-normal text-xs py-2 px-4 text-left">Benchmark</th>
                  <th className="font-normal text-xs py-2 px-4 text-left">Trend</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline/60">
                {statistics.map((stat, i) => (
                  <tr key={i} className="hover:bg-neutral-900/40">
                    <td className="py-2 px-4 text-neutral-200">{stat[0]}</td>
                    <td className="py-2 px-4 text-neutral-300">{stat[1]}</td>
                    <td className="py-2 px-4 text-neutral-300">{stat[2]}</td>
                    <td className="py-2 px-4 text-emerald-400">{stat[3]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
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
          <div className="overflow-auto">
            <table className="min-w-[400px] w-full text-sm">
              <thead>
                <tr className="text-neutral-400">
                  <th className="font-normal text-xs py-2 px-4 text-left">Security Name</th>
                  <th className="font-normal text-xs py-2 px-4 text-left">Returns</th>
                  <th className="font-normal text-xs py-2 px-4 text-left">Market Value</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline/60">
                {performanceExtremes.map((item, i) => (
                  <tr key={i} className="hover:bg-neutral-900/40">
                    <td className="py-2 px-4 text-neutral-200">{item[0]}</td>
                    <td className="py-2 px-4 text-emerald-400">{item[1]}</td>
                    <td className="py-2 px-4 text-neutral-300">{item[2]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* ✅ NEW SECTION — Allocation Charts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Donut Chart */}
        <div className="rounded-xl border border-outline/60 bg-neutral-950 p-4">
          <div className="flex justify-between items-center mb-4">
            <span className="text-xs text-neutral-300 font-medium">Allocation by Sub-Asset Class</span>
            <select className="bg-neutral-900 border border-outline/60 rounded px-2 py-1.5 text-xs text-neutral-300">
              <option>Percentage</option>
            </select>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={subAssetData}
                  dataKey="value"
                  innerRadius="60%"
                  outerRadius="80%"
                  paddingAngle={5}
                >
                  {subAssetData.map((entry, index) => (
                    <Cell key={index} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Bar Chart */}
        <div className="rounded-xl border border-outline/60 bg-neutral-950 p-4">
          <div className="flex justify-between items-center mb-4">
            <span className="text-xs text-neutral-300 font-medium">Allocation by Issuer</span>
            <select className="bg-neutral-900 border border-outline/60 rounded px-2 py-1.5 text-xs text-neutral-300">
              <option>Attribution</option>
              <option>Type</option>
            </select>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={issuerData}>
                <XAxis dataKey="name" stroke="#777" />
                <YAxis stroke="#777" />
                <Tooltip />
                <Legend />
                <Bar dataKey="Price" stackId="a" fill="#64CCC5" />
                <Bar dataKey="FX" stackId="a" fill="#4DB6AC" />
                <Bar dataKey="Income" stackId="a" fill="#00796B" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  )
}
