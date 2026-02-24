"use client";

import { motion } from "framer-motion";
import { TrendingUp, TrendingDown, Activity, BarChart3, Globe, Zap, Shield, Clock, DollarSign, ArrowUpRight, ArrowDownRight } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from "recharts";

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 },
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

// Sample stock data for charts
const chartData = [
  { time: "9:30", value: 4200 },
  { time: "10:00", value: 4250 },
  { time: "10:30", value: 4230 },
  { time: "11:00", value: 4280 },
  { time: "11:30", value: 4320 },
  { time: "12:00", value: 4300 },
  { time: "12:30", value: 4350 },
  { time: "13:00", value: 4380 },
  { time: "13:30", value: 4360 },
  { time: "14:00", value: 4400 },
  { time: "14:30", value: 4450 },
  { time: "15:00", value: 4420 },
  { time: "15:30", value: 4480 },
  { time: "16:00", value: 4500 },
];

// Sample stocks
const stocks = [
  { symbol: "AAPL", name: "Apple Inc.", price: 178.35, change: +2.45, percent: +1.39 },
  { symbol: "GOOGL", name: "Alphabet Inc.", price: 142.80, change: -1.20, percent: -0.83 },
  { symbol: "MSFT", name: "Microsoft", price: 378.90, change: +5.60, percent: +1.50 },
  { symbol: "TSLA", name: "Tesla Inc.", price: 245.60, change: -3.40, percent: -1.37 },
  { symbol: "AMZN", name: "Amazon.com", price: 155.30, change: +2.10, percent: +1.37 },
  { symbol: "NVDA", name: "NVIDIA", price: 495.20, change: +8.90, percent: +1.83 },
];

// Market indices
const indices = [
  { name: "S&P 500", value: "4,783.45", change: "+1.23%", up: true },
  { name: "NASDAQ", value: "15,120.30", change: "+0.87%", up: true },
  { name: "DOW JONES", value: "37,545.20", change: "-0.34%", up: false },
  { name: "RUSSELL 2000", value: "2,045.80", change: "+1.56%", up: true },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0f172a] text-slate-50 overflow-x-hidden">
      {/* Stock Ticker */}
      <div className="bg-slate-900/80 border-b border-slate-800 overflow-hidden">
        <div className="flex animate-ticker whitespace-nowrap py-3">
          {[...stocks, ...stocks].map((stock, index) => (
            <div key={index} className="flex items-center gap-4 px-6">
              <span className="font-bold text-slate-300">{stock.symbol}</span>
              <span className="text-slate-400">${stock.price}</span>
              <span className={stock.change > 0 ? "text-emerald-400" : "text-red-400"}>
                {stock.change > 0 ? "+" : ""}{stock.percent}%
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative min-h-[80vh] flex items-center justify-center px-6 py-24">
        {/* Background effects */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-blue-500/10 rounded-full blur-[120px]" />
          <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-emerald-500/10 rounded-full blur-[100px]" />
        </div>

        <motion.div
          initial="initial"
          animate="animate"
          variants={staggerContainer}
          className="relative z-10 text-center max-w-5xl mx-auto"
        >
          <motion.div variants={fadeIn} className="mb-6">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm font-medium">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              Markets Open
            </span>
          </motion.div>

          <motion.h1
            variants={fadeIn}
            className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter mb-6"
          >
            <span className="gradient-text">StockPulse</span>
          </motion.h1>

          <motion.p
            variants={fadeIn}
            className="text-xl md:text-2xl text-slate-400 mb-4 font-light"
          >
            Real-time market insights at your fingertips
          </motion.p>

          <motion.p
            variants={fadeIn}
            className="text-lg text-slate-500 max-w-2xl mx-auto leading-relaxed mb-12"
          >
            Track stocks, analyze trends, and make informed decisions with powerful tools designed for modern investors.
          </motion.p>

          <motion.div variants={fadeIn} className="flex flex-wrap justify-center gap-4">
            <a
              href="#market-overview"
              className="px-8 py-3 rounded-full bg-blue-500 text-white font-medium hover:bg-blue-600 transition-all duration-300 hover:scale-105 glow-blue"
            >
              View Markets
            </a>
            <a
              href="#features"
              className="px-8 py-3 rounded-full border border-slate-700 text-slate-300 font-medium hover:border-slate-500 hover:text-white transition-all duration-300"
            >
              Explore Features
            </a>
          </motion.div>
        </motion.div>
      </section>

      {/* Market Overview */}
      <section id="market-overview" className="py-20 px-6 bg-slate-900/30">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight">
              Market Overview
            </h2>
            <p className="text-xl text-slate-500">
              Today's major indices performance
            </p>
          </motion.div>

          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {indices.map((index, i) => (
              <motion.div
                key={i}
                variants={fadeIn}
                className="p-6 rounded-2xl bg-slate-800/50 border border-slate-700/50 hover:border-slate-600 transition-all duration-300"
              >
                <h3 className="text-sm text-slate-400 mb-2">{index.name}</h3>
                <p className="text-3xl font-bold text-slate-100 mb-2">{index.value}</p>
                <div className={`flex items-center gap-1 ${index.up ? "text-emerald-400" : "text-red-400"}`}>
                  {index.up ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />}
                  <span className="font-medium">{index.change}</span>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Chart */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-12 p-6 rounded-2xl bg-slate-800/30 border border-slate-700/50"
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold">S&P 500 Intraday</h3>
              <div className="flex gap-2">
                <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 text-sm">+1.23%</span>
              </div>
            </div>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData}>
                  <defs>
                    <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                  <XAxis dataKey="time" stroke="#64748b" />
                  <YAxis stroke="#64748b" domain={["dataMin - 50", "dataMax + 50"]} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '8px' }}
                    itemStyle={{ color: '#f8fafc' }}
                  />
                  <Area type="monotone" dataKey="value" stroke="#3b82f6" strokeWidth={2} fillOpacity={1} fill="url(#colorValue)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stock Grid */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight">
              Trending Stocks
            </h2>
            <p className="text-xl text-slate-500">
              Most active stocks today
            </p>
          </motion.div>

          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {stocks.map((stock, index) => (
              <motion.div
                key={index}
                variants={fadeIn}
                className="p-6 rounded-2xl bg-slate-800/50 border border-slate-700/50 hover:border-slate-600 hover:bg-slate-800/70 transition-all duration-300 group cursor-pointer"
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-slate-100">{stock.symbol}</h3>
                    <p className="text-sm text-slate-400">{stock.name}</p>
                  </div>
                  <div className={`p-2 rounded-lg ${stock.change > 0 ? "bg-emerald-500/10" : "bg-red-500/10"}`}>
                    {stock.change > 0 ? (
                      <TrendingUp className={`w-5 h-5 text-emerald-400`} />
                    ) : (
                      <TrendingDown className={`w-5 h-5 text-red-400`} />
                    )}
                  </div>
                </div>
                <div className="flex items-end justify-between">
                  <div>
                    <p className="text-2xl font-bold text-slate-100">${stock.price}</p>
                  </div>
                  <div className={`flex items-center gap-1 ${stock.change > 0 ? "text-emerald-400" : "text-red-400"}`}>
                    <span className="font-medium">
                      {stock.change > 0 ? "+" : ""}{stock.change} ({stock.change > 0 ? "+" : ""}{stock.percent}%)
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20 px-6 bg-slate-900/30">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight">
              Powerful Features
            </h2>
            <p className="text-xl text-slate-500">
              Everything you need to stay ahead
            </p>
          </motion.div>

          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {[
              { icon: Activity, title: "Real-time Data", description: "Live stock prices and market updates" },
              { icon: BarChart3, title: "Advanced Charts", description: "Technical analysis with powerful tools" },
              { icon: Globe, title: "Global Markets", description: "Track markets worldwide 24/7" },
              { icon: Zap, title: "Instant Alerts", description: "Get notified of price movements" },
              { icon: Shield, title: "Secure", description: "Bank-level security for your data" },
              { icon: Clock, title: "Extended Hours", description: "Pre-market and after-hours trading" },
              { icon: DollarSign, title: "Portfolio", description: "Track all your investments" },
              { icon: TrendingUp, title: "Analytics", description: "AI-powered market insights" },
            ].map((feature, index) => (
              <motion.div
                key={index}
                variants={fadeIn}
                className="p-6 rounded-2xl bg-slate-800/30 border border-slate-700/30 hover:border-slate-600 hover:bg-slate-800/50 transition-all duration-300"
              >
                <feature.icon className="w-8 h-8 text-blue-400 mb-4" />
                <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
                <p className="text-slate-500 text-sm">{feature.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="p-12 rounded-3xl bg-gradient-to-br from-blue-500/20 to-emerald-500/20 border border-blue-500/20"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Ready to start investing?
            </h2>
            <p className="text-xl text-slate-400 mb-8">
              Join millions of investors tracking the markets with StockPulse
            </p>
            <button className="px-8 py-4 rounded-full bg-blue-500 text-white font-semibold hover:bg-blue-600 transition-all duration-300 hover:scale-105">
              Get Started Free
            </button>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 px-6 border-t border-slate-800">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-3">
            <Activity className="w-8 h-8 text-blue-400" />
            <span className="text-2xl font-bold gradient-text">StockPulse</span>
          </div>
          <p className="text-slate-500 text-sm">
            Market data provided for educational purposes
          </p>
          <p className="text-slate-600 text-sm">
            © 2025 StockPulse
          </p>
        </div>
      </footer>
    </main>
  );
}
