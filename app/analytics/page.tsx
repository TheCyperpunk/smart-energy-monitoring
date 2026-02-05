'use client'

// Enhanced Analytics Page with Modern Design

import { useState } from 'react'
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, PieChart, Pie, Cell } from 'recharts'
import { TrendingUp, Calendar, Download, Zap, DollarSign, TrendingDown } from 'lucide-react'
import { Button } from '@/components/ui/button'
import Navigation from '@/components/Navigation'

export default function Analytics() {
  const [timeRange, setTimeRange] = useState<'6m' | '1y' | 'all'>('6m')

  // Complete data for all time ranges
  const allMonthlyData = [
    // Last year
    { month: 'Jul \'23', usage: 198, cost: 1683 },
    { month: 'Aug \'23', usage: 212, cost: 1802 },
    { month: 'Sep \'23', usage: 189, cost: 1606 },
    { month: 'Oct \'23', usage: 201, cost: 1709 },
    { month: 'Nov \'23', usage: 223, cost: 1896 },
    { month: 'Dec \'23', usage: 245, cost: 2083 },
    // This year
    { month: 'Jan', usage: 234, cost: 1989 },
    { month: 'Feb', usage: 321, cost: 2729 },
    { month: 'Mar', usage: 289, cost: 2456 },
    { month: 'Apr', usage: 345, cost: 2933 },
    { month: 'May', usage: 412, cost: 3502 },
    { month: 'Jun', usage: 498, cost: 4233 },
  ]

  // Filter data based on selected time range
  const getFilteredData = () => {
    if (timeRange === '6m') {
      return allMonthlyData.slice(-6) // Last 6 months
    } else if (timeRange === '1y') {
      return allMonthlyData.slice(-12) // Last 12 months
    }
    return allMonthlyData // All time
  }

  const monthlyData = getFilteredData()

  const deviceData = [
    { name: 'AC Unit', value: 45, cost: 1890, color: '#3b82f6' },
    { name: 'Water Heater', value: 25, cost: 1050, color: '#06b6d4' },
    { name: 'Refrigerator', value: 15, cost: 630, color: '#8b5cf6' },
    { name: 'Lighting', value: 10, cost: 420, color: '#ec4899' },
    { name: 'Others', value: 5, cost: 210, color: '#f97316' },
  ]

  const colors = ['#3b82f6', '#06b6d4', '#8b5cf6', '#ec4899', '#f97316']

  // Custom Tooltip Component
  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="glass-dark rounded-xl p-4 border border-slate-700/30 shadow-xl">
          <p className="text-white font-semibold mb-2">{payload[0].payload.month}</p>
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-blue-500"></div>
              <span className="text-sm text-slate-300">Usage: <span className="text-white font-medium">{payload[0].value} kWh</span></span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-cyan-400"></div>
              <span className="text-sm text-slate-300">Cost: <span className="text-white font-medium">₹{payload[1]?.value || 0}</span></span>
            </div>
          </div>
        </div>
      )
    }
    return null
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 flex flex-col">
      {/* Animated background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-cyan-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000" />
      </div>

      <div className="relative z-10 md:ml-64 pb-24 md:pb-8 flex-1">
        {/* Header */}
        <header className="glass-dark sticky top-0 z-40 border-b border-slate-700/30 backdrop-blur-xl">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-gradient-to-r from-blue-500 to-cyan-400 rounded-xl">
                  <TrendingUp className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-white">Energy Analytics</h1>
                  <p className="text-sm text-slate-400">Detailed consumption analysis</p>
                </div>
              </div>
              <Button className="bg-gradient-to-r from-blue-500 to-cyan-400 hover:from-blue-600 hover:to-cyan-500 text-white border-0 rounded-xl px-6 shadow-lg hover:shadow-xl hover:shadow-blue-500/20 transition-all duration-300 flex items-center gap-2">
                <Download className="w-4 h-4" />
                Export
              </Button>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* KPIs with Stagger Animation */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <div className="glass-dark rounded-2xl p-6 border border-slate-700/30 hover:border-blue-500/30 transition-all duration-300 group hover:scale-105 hover:shadow-xl hover:shadow-blue-500/20 animate-fade-in" style={{ animationDelay: '0ms' }}>
              <div className="flex items-center justify-between mb-2">
                <p className="text-slate-400 text-sm font-medium">Total Usage (Jun)</p>
                <div className="p-2 bg-blue-500/20 rounded-lg group-hover:bg-blue-500/30 transition-colors group-hover:rotate-12 duration-300">
                  <Zap className="w-4 h-4 text-blue-400" />
                </div>
              </div>
              <p className="text-3xl font-bold text-white mt-2 group-hover:text-blue-400 transition-colors">498 kWh</p>
              <div className="flex items-center gap-1 mt-2">
                <TrendingUp className="w-3 h-3 text-green-400 group-hover:animate-bounce" />
                <p className="text-xs text-green-400 font-medium">20.8% from May</p>
              </div>
            </div>

            <div className="glass-dark rounded-2xl p-6 border border-slate-700/30 hover:border-cyan-500/30 transition-all duration-300 group hover:scale-105 hover:shadow-xl hover:shadow-cyan-500/20 animate-fade-in" style={{ animationDelay: '100ms' }}>
              <div className="flex items-center justify-between mb-2">
                <p className="text-slate-400 text-sm font-medium">Total Cost (Jun)</p>
                <div className="p-2 bg-cyan-500/20 rounded-lg group-hover:bg-cyan-500/30 transition-colors group-hover:rotate-12 duration-300">
                  <DollarSign className="w-4 h-4 text-cyan-400" />
                </div>
              </div>
              <p className="text-3xl font-bold text-white mt-2 group-hover:text-cyan-400 transition-colors">₹4,233</p>
              <div className="flex items-center gap-1 mt-2">
                <TrendingUp className="w-3 h-3 text-green-400 group-hover:animate-bounce" />
                <p className="text-xs text-green-400 font-medium">20.8% from May</p>
              </div>
            </div>

            <div className="glass-dark rounded-2xl p-6 border border-slate-700/30 hover:border-purple-500/30 transition-all duration-300 group hover:scale-105 hover:shadow-xl hover:shadow-purple-500/20 animate-fade-in" style={{ animationDelay: '200ms' }}>
              <div className="flex items-center justify-between mb-2">
                <p className="text-slate-400 text-sm font-medium">Average Daily</p>
                <div className="p-2 bg-purple-500/20 rounded-lg group-hover:bg-purple-500/30 transition-colors group-hover:rotate-12 duration-300">
                  <Calendar className="w-4 h-4 text-purple-400" />
                </div>
              </div>
              <p className="text-3xl font-bold text-white mt-2 group-hover:text-purple-400 transition-colors">16.6 kWh</p>
              <p className="text-xs text-slate-400 mt-2 font-medium">~₹141/day</p>
            </div>

            <div className="glass-dark rounded-2xl p-6 border border-slate-700/30 hover:border-orange-500/30 transition-all duration-300 group hover:scale-105 hover:shadow-xl hover:shadow-orange-500/20 animate-fade-in" style={{ animationDelay: '300ms' }}>
              <div className="flex items-center justify-between mb-2">
                <p className="text-slate-400 text-sm font-medium">Peak Usage</p>
                <div className="p-2 bg-orange-500/20 rounded-lg group-hover:bg-orange-500/30 transition-colors group-hover:rotate-12 duration-300">
                  <TrendingUp className="w-4 h-4 text-orange-400" />
                </div>
              </div>
              <p className="text-3xl font-bold text-white mt-2 group-hover:text-orange-400 transition-colors">2.4 kW</p>
              <p className="text-xs text-slate-400 mt-2 font-medium">@20:30 avg</p>
            </div>
          </div>

          {/* Monthly Consumption Chart */}
          <div className="glass-dark rounded-2xl p-6 border border-slate-700/30 mb-8">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-xl font-bold text-white">Monthly Consumption</h2>
                <p className="text-sm text-slate-400 mt-1">Usage and cost trends over time</p>
              </div>

              {/* Time Range Selector */}
              <div className="flex gap-2">
                {(['6m', '1y', 'all'] as const).map((range) => (
                  <button
                    key={range}
                    onClick={() => setTimeRange(range)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${timeRange === range
                      ? 'bg-gradient-to-r from-blue-500 to-cyan-400 text-white shadow-lg shadow-blue-500/20'
                      : 'glass-dark text-slate-300 hover:text-white border border-slate-700/30 hover:border-blue-500/30'
                      }`}
                  >
                    {range === '6m' ? '6 Months' : range === '1y' ? '1 Year' : 'All Time'}
                  </button>
                ))}
              </div>
            </div>

            <ResponsiveContainer width="100%" height={350}>
              <BarChart data={monthlyData} barGap={8}>
                <defs>
                  <linearGradient id="usageGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#3b82f6" stopOpacity={0.8} />
                    <stop offset="100%" stopColor="#3b82f6" stopOpacity={0.3} />
                  </linearGradient>
                  <linearGradient id="costGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#06b6d4" stopOpacity={0.8} />
                    <stop offset="100%" stopColor="#06b6d4" stopOpacity={0.3} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(100, 116, 139, 0.1)" vertical={false} />
                <XAxis
                  dataKey="month"
                  stroke="rgba(148, 163, 184, 0.6)"
                  style={{ fontSize: '13px', fontWeight: 500 }}
                  tickLine={false}
                  axisLine={{ stroke: 'rgba(100, 116, 139, 0.2)' }}
                />
                <YAxis
                  yAxisId="left"
                  stroke="rgba(148, 163, 184, 0.6)"
                  style={{ fontSize: '12px' }}
                  tickLine={false}
                  axisLine={{ stroke: 'rgba(100, 116, 139, 0.2)' }}
                />
                <YAxis
                  yAxisId="right"
                  orientation="right"
                  stroke="rgba(148, 163, 184, 0.6)"
                  style={{ fontSize: '12px' }}
                  tickLine={false}
                  axisLine={{ stroke: 'rgba(100, 116, 139, 0.2)' }}
                />
                <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(59, 130, 246, 0.1)' }} />
                <Legend
                  wrapperStyle={{ paddingTop: '20px' }}
                  iconType="circle"
                  formatter={(value) => <span className="text-slate-300 font-medium">{value}</span>}
                />
                <Bar
                  yAxisId="left"
                  dataKey="usage"
                  fill="url(#usageGradient)"
                  radius={[8, 8, 0, 0]}
                  name="Usage (kWh)"
                  maxBarSize={60}
                />
                <Bar
                  yAxisId="right"
                  dataKey="cost"
                  fill="url(#costGradient)"
                  radius={[8, 8, 0, 0]}
                  name="Cost (₹)"
                  maxBarSize={60}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Device Breakdown */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            {/* Enhanced Pie Chart */}
            <div className="glass-dark rounded-2xl p-6 border border-slate-700/30">
              <h2 className="text-xl font-bold text-white mb-2">Device Contribution</h2>
              <p className="text-sm text-slate-400 mb-6">Energy usage distribution by device type</p>

              <div className="relative">
                <ResponsiveContainer width="100%" height={350}>
                  <PieChart>
                    <defs>
                      {deviceData.map((device, index) => (
                        <linearGradient key={`gradient-${index}`} id={`deviceGradient-${index}`} x1="0" y1="0" x2="1" y2="1">
                          <stop offset="0%" stopColor={device.color} stopOpacity={0.9} />
                          <stop offset="100%" stopColor={device.color} stopOpacity={0.6} />
                        </linearGradient>
                      ))}
                    </defs>
                    <Pie
                      data={deviceData}
                      cx="50%"
                      cy="50%"
                      labelLine={{
                        stroke: 'rgba(148, 163, 184, 0.5)',
                        strokeWidth: 2
                      }}
                      label={({ cx, cy, midAngle, innerRadius, outerRadius, name, value }) => {
                        const RADIAN = Math.PI / 180
                        const radius = outerRadius + 30
                        const x = cx + radius * Math.cos(-midAngle * RADIAN)
                        const y = cy + radius * Math.sin(-midAngle * RADIAN)

                        return (
                          <text
                            x={x}
                            y={y}
                            fill="white"
                            textAnchor={x > cx ? 'start' : 'end'}
                            dominantBaseline="central"
                            className="text-sm font-semibold"
                          >
                            {`${name}: ${value}%`}
                          </text>
                        )
                      }}
                      outerRadius={110}
                      innerRadius={0}
                      fill="#8884d8"
                      dataKey="value"
                      paddingAngle={2}
                      animationBegin={0}
                      animationDuration={800}
                    >
                      {deviceData.map((entry, index) => (
                        <Cell
                          key={`cell-${index}`}
                          fill={`url(#deviceGradient-${index})`}
                          stroke="rgba(15, 23, 42, 0.5)"
                          strokeWidth={2}
                          className="hover:opacity-80 transition-opacity duration-300 cursor-pointer"
                        />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{
                        backgroundColor: 'rgba(15, 23, 42, 0.95)',
                        border: '1px solid rgba(100, 116, 139, 0.3)',
                        borderRadius: '12px',
                        padding: '12px',
                        boxShadow: '0 10px 40px rgba(0, 0, 0, 0.3)'
                      }}
                      formatter={(value: any, name: string, props: any) => [
                        <span className="text-white font-semibold">{value}%</span>,
                        <span className="text-slate-300">{name}</span>
                      ]}
                    />
                  </PieChart>
                </ResponsiveContainer>

                {/* Center Label */}
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center pointer-events-none">
                  <p className="text-3xl font-bold text-white">100%</p>
                  <p className="text-xs text-slate-400 mt-1">Total Usage</p>
                </div>
              </div>
            </div>

            {/* Device Cost Table */}
            <div className="glass-dark rounded-2xl p-6 border border-slate-700/30">
              <h2 className="text-xl font-bold text-white mb-6">Cost Breakdown</h2>
              <div className="space-y-3">
                {deviceData.map((device, idx) => (
                  <div
                    key={device.name}
                    className="flex items-center justify-between p-4 bg-slate-800/30 rounded-xl border border-slate-700/30 hover:border-blue-500/30 transition-all duration-300 group"
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: device.color }}
                      />
                      <span className="text-white font-medium group-hover:text-blue-400 transition-colors">{device.name}</span>
                    </div>
                    <div className="text-right">
                      <p className="text-white font-bold">₹{device.cost}</p>
                      <p className="text-xs text-slate-400">{device.value}% of total</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Cost Trend */}
          <div className="glass-dark rounded-2xl p-6 border border-slate-700/30">
            <h2 className="text-xl font-bold text-white mb-6">Cost Trend</h2>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={monthlyData}>
                <defs>
                  <linearGradient id="lineGradient" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#3b82f6" />
                    <stop offset="100%" stopColor="#06b6d4" />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(100, 116, 139, 0.1)" />
                <XAxis
                  dataKey="month"
                  stroke="rgba(148, 163, 184, 0.6)"
                  style={{ fontSize: '13px' }}
                  tickLine={false}
                />
                <YAxis
                  stroke="rgba(148, 163, 184, 0.6)"
                  style={{ fontSize: '12px' }}
                  tickLine={false}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(15, 23, 42, 0.9)',
                    border: '1px solid rgba(100, 116, 139, 0.3)',
                    borderRadius: '12px',
                    padding: '12px'
                  }}
                />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="cost"
                  stroke="url(#lineGradient)"
                  strokeWidth={3}
                  dot={{ fill: '#3b82f6', r: 5, strokeWidth: 2, stroke: '#fff' }}
                  activeDot={{ r: 7, strokeWidth: 2 }}
                  name="Cost (₹)"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </main>
      </div>

      <Navigation />
    </div>
  )
}
