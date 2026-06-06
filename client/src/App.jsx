import { useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
    Legend,
} from "recharts";
function App() {
  const [activeTab, setActiveTab] = useState('dashboard')
const [analyticsData, setAnalyticsData] = useState(null);
  // Sample hardcoded metrics for layout rendering
  const kpis = [
    { name: 'Total Raw Records', value: '1.24M', change: '+12.4%', color: 'from-blue-500/20 to-indigo-500/20', text: 'text-indigo-400' },
    { name: 'Connected Data Sources', value: '12', change: 'Stable', color: 'from-emerald-500/20 to-teal-500/20', text: 'text-emerald-400' },
    { name: 'Active ML Models', value: '4 / 6', change: '+1 Running', color: 'from-purple-500/20 to-pink-500/20', text: 'text-purple-400' },
    { name: 'API Server Latency', value: '42ms', change: '-4ms', color: 'from-amber-500/20 to-orange-500/20', text: 'text-amber-400' }
  ]

  const sidebarItems = [
    { id: 'dashboard', name: 'Dashboard', icon: '📊' },
    { id: 'sources', name: 'Data Sources', icon: '🔌' },
    { id: 'models', name: 'AI Models', icon: '🤖' },
    { id: 'settings', name: 'Settings', icon: '⚙️' }
  ]

  return (
    <div className="flex min-h-screen bg-slate-950 text-slate-100 font-sans antialiased selection:bg-indigo-500 selection:text-white">
      {/* Sidebar Navigation */}
      <aside className="w-64 border-r border-slate-800 bg-slate-900/50 backdrop-blur-md flex flex-col justify-between p-4">
        <div>
          {/* Logo */}
          <div className="flex items-center gap-3 px-2 py-4 mb-6">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-500 to-violet-500 flex items-center justify-center shadow-lg shadow-indigo-500/30">
              <span className="font-extrabold text-xl tracking-wider">Ω</span>
            </div>
            <div>
              <h1 className="font-bold text-lg leading-none tracking-tight">Antigravity</h1>
              <span className="text-xs text-slate-500 font-medium uppercase tracking-widest">AI Analytics</span>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="space-y-1">
            {sidebarItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 cursor-pointer ${
                  activeTab === item.id
                    ? 'bg-indigo-500/10 text-indigo-400 border-l-2 border-indigo-500 font-semibold'
                    : 'text-slate-400 hover:bg-slate-800/40 hover:text-slate-200 border-l-2 border-transparent'
                }`}
              >
                <span className="text-lg">{item.icon}</span>
                {item.name}
              </button>
            ))}
          </nav>
        </div>

        {/* Footer Sidebar Info */}
        <div className="bg-slate-800/40 rounded-xl p-3 border border-slate-800/50">
          <div className="flex items-center gap-2 mb-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
            <span className="text-xs text-slate-400 font-medium">AI Agent Connected</span>
          </div>
          <p className="text-[10px] text-slate-500 leading-normal">
            Services synced & operational. DB running on localhost.
          </p>
        </div>
      </aside>

      {/* Main Panel */}
      <main className="flex-1 flex flex-col min-w-0 overflow-y-auto">
        {/* Top Header */}
        <header className="h-16 border-b border-slate-800 bg-slate-900/20 backdrop-blur-md px-6 flex items-center justify-between">
          <div className="flex items-center gap-4 w-96">
            <span className="text-slate-400">🔍</span>
            <input
              type="text"
              placeholder="Search datasets, models, configurations..."
              className="bg-transparent border-0 text-sm focus:outline-none focus:ring-0 text-slate-200 placeholder:text-slate-500 w-full"
            />
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-slate-800/50 border border-slate-800 text-xs text-slate-300">
              <span className="font-semibold text-indigo-400">Dev Server:</span> Running
            </div>
            <div className="w-8 h-8 rounded-full bg-indigo-600/30 border border-indigo-500/50 flex items-center justify-center font-bold text-indigo-400 text-xs">
              HP
            </div>
          </div>
        </header>

        {/* Contents */}
        <div className="p-6 space-y-6 max-w-7xl w-full mx-auto">
          {/* Hero Section */}
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-slate-100">Analytics Console</h2>
              <p className="text-sm text-slate-400">
                Manage, model, and visualize real-time structured data feeds.
              </p>
            </div>
            <div className="flex gap-3">
             <button
  onClick={() => {
    if (!analyticsData) {
      alert("Run Model first!");
      return;
    }

    const csvContent =
      "Label,Value\n" +
      analyticsData.predictions
        .map((item) => `${item.label},${item.value}`)
        .join("\n");

    const blob = new Blob([csvContent], {
      type: "text/csv;charset=utf-8;",
    });

    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);

    link.setAttribute("href", url);
    link.setAttribute("download", "predictions.csv");
    link.style.visibility = "hidden";

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }}
  className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-sm font-semibold rounded-lg transition border border-slate-700/60 cursor-pointer"
>
  Export Data
</button>
<button
onClick={async () => {
  try {
    console.log("Button clicked");

    const response = await fetch(
      "http://localhost:8000/api/v1/analytics/analyze",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          data_points: [
            { label: "Jan", value: 10 },
            { label: "Feb", value: 20 },
            { label: "Mar", value: 30 },
            { label: "Apr", value: 40 },
            { label: "May", value: 50 }
          ],
          parameters: {}
        }),
      }
    );

    console.log("Status:", response.status);

    const text = await response.text();
    console.log("RAW RESPONSE:", text);

    const data = JSON.parse(text);
console.log(data);
setAnalyticsData(data);

  } catch (err) {
    console.error("ERROR:", err);
    alert("ERROR: " + err.message);
  }
}}

  className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-sm font-semibold rounded-lg transition shadow-lg shadow-indigo-600/20 cursor-pointer"
>
  Run Model 
</button>
            </div>
          </div>
{analyticsData && (
  <div className="bg-slate-900 border border-slate-700 rounded-xl p-5 mt-6">
    <h3 className="text-xl font-bold mb-4">Analytics Result</h3>

    <div className="mb-4">
      <p>Total Records: {analyticsData.summary.count}</p>
      <p>Mean: {analyticsData.summary.mean}</p>
      <p>Median: {analyticsData.summary.median}</p>
      <p>Min: {analyticsData.summary.min}</p>
      <p>Max: {analyticsData.summary.max}</p>
    </div>

    <h4 className="font-semibold mb-2">Predictions</h4>

    {analyticsData.predictions.map((item, index) => (
      <div key={index}>
        {item.label}: {item.value}
      </div>
    ))}
  </div>
)}
{analyticsData && (
<div className="mt-6">
  <h4 className="font-semibold mb-2">Prediction Chart</h4>

  <div style={{ width: "100%", height: 300 }}>
    <ResponsiveContainer>
      <LineChart data={analyticsData.predictions}>
  <CartesianGrid strokeDasharray="3 3" stroke="#334155" />

  <XAxis
    dataKey="label"
    stroke="#94a3b8"
  />

  <YAxis
    stroke="#94a3b8"
  />

  <Tooltip
    contentStyle={{
      backgroundColor: "#2457cb",
      border: "1px solid #334155",
      borderRadius: "10px",
    }}
  />

  <Legend />

  <Line
    type="monotone"
    dataKey="value"
    name="Prediction"
    stroke="#6366f1"
    strokeWidth={4}
    dot={{ r: 6 }}
    activeDot={{ r: 8 }}
  />
</LineChart>
    </ResponsiveContainer>
  </div>
</div>
)}
          {/* KPI Matrix */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {kpis.map((kpi, idx) => (
              <div
                key={idx}
                className={`p-5 rounded-2xl bg-gradient-to-br ${kpi.color} border border-slate-800/50 hover:border-slate-700/40 transition duration-300`}
              >
                <span className="text-xs text-slate-400 font-medium uppercase tracking-wider block mb-1">
                  {kpi.name}
                </span>
                <div className="flex items-baseline justify-between mt-1">
                  <span className="text-2xl font-bold tracking-tight text-white">{kpi.value}</span>
                  <span className={`text-xs font-semibold ${kpi.text}`}>{kpi.change}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Core Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Visual Charts Skeleton */}
            <div className="lg:col-span-2 bg-slate-900/40 border border-slate-800/60 rounded-2xl p-6 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold text-slate-200">Data Forecasting Trend</h3>
                  <span className="text-xs text-slate-500">FastAPI Projection Model v1.0</span>
                </div>
                <div className="flex gap-2">
                  <span className="w-3 h-3 rounded-full bg-indigo-500 inline-block"></span>
                  <span className="text-xs text-slate-400">Projections</span>
                </div>
              </div>
              <div className="h-64 rounded-xl border border-dashed border-slate-800 bg-slate-950/40 flex flex-col items-center justify-center p-4">
                <span className="text-4xl mb-2">📈</span>
                <p className="text-sm font-medium text-slate-400">Trend Chart Placeholder</p>
                <p className="text-xs text-slate-500 max-w-xs text-center mt-1">
                  Once visual packages are loaded, dynamic charts will render here.
                </p>
              </div>
            </div>

            {/* AI Assistant Console */}
            <div className="bg-slate-900/40 border border-slate-800/60 rounded-2xl p-6 flex flex-col justify-between space-y-4">
              <div>
                <h3 className="font-semibold text-slate-200 flex items-center gap-2">
                  <span>🤖</span> AI Insights Console
                </h3>
                <p className="text-xs text-slate-400 mt-1">
                  Automated checks running against Express APIs.
                </p>
              </div>

              {/* Insights List */}
              <div className="space-y-3 flex-1 overflow-y-auto">
                <div className="p-3.5 rounded-xl bg-slate-800/20 border border-slate-800/50">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-xs font-semibold text-indigo-400">Anomalous Spike</span>
                    <span className="text-[10px] text-slate-500">10m ago</span>
                  </div>
                  <p className="text-xs text-slate-300">
                    Outlier calculated in transaction values. Standard Deviation surpassed threshold 3.2x.
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-800/20 border border-slate-800/50">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-xs font-semibold text-emerald-400">Seasonal Forecast</span>
                    <span className="text-[10px] text-slate-500">1h ago</span>
                  </div>
                  <p className="text-xs text-slate-300">
                    Linear projections indicate a +14.2% demand spike in coming 3 reporting steps.
                  </p>
                </div>
              </div>

              <div className="pt-2 border-t border-slate-800">
                <button className="w-full py-2.5 bg-slate-800 hover:bg-slate-700 border border-slate-700/60 text-xs font-semibold rounded-xl text-indigo-300 transition cursor-pointer">
                  Request AI Audit
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

export default App
