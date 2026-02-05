'use client'

import { useState } from 'react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

export default function EnergyChart() {
  const [timeRange, setTimeRange] = useState('24h')

  const chartData24h = [
    { time: '00:00', power: 500, cost: 4.25 },
    { time: '04:00', power: 300, cost: 2.55 },
    { time: '08:00', power: 800, cost: 6.8 },
    { time: '12:00', power: 1200, cost: 10.2 },
    { time: '16:00', power: 1400, cost: 11.9 },
    { time: '20:00', power: 1100, cost: 9.35 },
    { time: '23:59', power: 600, cost: 5.1 },
  ]

  const chartData7d = [
    { time: 'Mon', power: 1100, cost: 9.35 },
    { time: 'Tue', power: 1200, cost: 10.2 },
    { time: 'Wed', power: 950, cost: 8.08 },
    { time: 'Thu', power: 1400, cost: 11.9 },
    { time: 'Fri', power: 1300, cost: 11.05 },
    { time: 'Sat', power: 800, cost: 6.8 },
    { time: 'Sun', power: 900, cost: 7.65 },
  ]

  const data = timeRange === '24h' ? chartData24h : chartData7d

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-slate-950 border border-slate-700 rounded-lg p-3 shadow-xl">
          <p className="text-slate-200 text-sm font-medium">{payload[0].payload.time}</p>
          <p className="text-blue-400 text-sm">Power: {payload[0].value}W</p>
          <p className="text-cyan-400 text-xs text-xs">Cost: ₹{payload[0].payload.cost}</p>
        </div>
      )
    }
    return null
  }

  return (
    <div className="glass-dark rounded-2xl p-6 border border-slate-700/30">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-lg font-semibold text-white">Energy Consumption</h2>
          <p className="text-slate-400 text-sm mt-1">Real-time power usage</p>
        </div>

        <div className="flex gap-2">
          {['24h', '7d', '30d'].map((range) => (
            <button
              key={range}
              onClick={() => setTimeRange(range)}
              className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 text-sm ${
                timeRange === range
                  ? 'bg-gradient-to-r from-blue-500 to-cyan-400 text-white shadow-lg shadow-blue-500/20'
                  : 'bg-slate-800/50 text-slate-300 hover:bg-slate-700/50'
              }`}
            >
              {range}
            </button>
          ))}
        </div>
      </div>

      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <defs>
            <linearGradient id="colorPower" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8} />
              <stop offset="95%" stopColor="#06b6d4" stopOpacity={0.1} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(100, 116, 139, 0.1)" />
          <XAxis dataKey="time" stroke="rgba(148, 163, 184, 0.5)" style={{ fontSize: '12px' }} />
          <YAxis stroke="rgba(148, 163, 184, 0.5)" style={{ fontSize: '12px' }} />
          <Tooltip content={<CustomTooltip />} />
          <Line
            type="monotone"
            dataKey="power"
            stroke="#3b82f6"
            strokeWidth={3}
            dot={{ fill: '#06b6d4', r: 5 }}
            activeDot={{ r: 7 }}
            fillOpacity={1}
            fill="url(#colorPower)"
            isAnimationActive={true}
            animationDuration={800}
          />
        </LineChart>
      </ResponsiveContainer>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mt-6 pt-6 border-t border-slate-700/30">
        <div>
          <p className="text-slate-400 text-xs">Peak Usage</p>
          <p className="text-white font-bold text-lg mt-1">1.4 kW</p>
        </div>
        <div>
          <p className="text-slate-400 text-xs">Avg Usage</p>
          <p className="text-white font-bold text-lg mt-1">980 W</p>
        </div>
        <div>
          <p className="text-slate-400 text-xs">Total Cost</p>
          <p className="text-white font-bold text-lg mt-1">₹83.30</p>
        </div>
      </div>
    </div>
  )
}
