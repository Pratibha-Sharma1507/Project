import React from "react";

export default function Dashboard() {
  const cards = [
    { title: "Total Portfolio Value", value: "$1,245,200", change: "+2.4%" },
    { title: "Cash & Cash Equivalents", value: "$345,000", change: "+0.8%" },
    { title: "Equity Holdings", value: "$589,000", change: "-1.2%" },
    { title: "Fixed Income", value: "$198,000", change: "+1.0%" },
  ];

  return (
    <div className="min-h-screen bg-neutral-950 text-gray-100 p-6">
      {/* Dashboard Header */}
      <div className="mb-6 flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-semibold text-white">Dashboard Overview</h1>
          <p className="text-sm text-neutral-400">Welcome back, Pratibha 👋</p>
        </div>
        <button className="bg-accent/30 border border-accent/50 text-purple-300 px-4 py-2 rounded-lg hover:bg-accent/50 hover:text-white transition">
          + Add Widget
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
        {cards.map((card, i) => {
          const isPositive = card.change.startsWith("+");
          return (
            <div
              key={i}
              className="bg-neutral-900 border border-neutral-800 rounded-2xl p-5 shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <p className="text-sm text-neutral-400">{card.title}</p>
              <h2 className="text-2xl font-semibold text-white mt-2">
                {card.value}
              </h2>
              <p
                className={`text-sm font-medium mt-1 ${
                  isPositive ? "text-green-400" : "text-red-400"
                }`}
              >
                {card.change}
              </p>
            </div>
          );
        })}
      </div>

      {/* Placeholder Chart Section */}
      <div className="mt-10 bg-neutral-900 border border-neutral-800 rounded-2xl p-6 h-72 flex items-center justify-center text-neutral-500">
        📊 Chart or Analytics Section (Coming Soon)
      </div>
    </div>
  );
}
