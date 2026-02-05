'use client'

// Enhanced Dashboard with Room Cards, Scene Buttons, and Real-time Data

import { useRouter } from 'next/navigation'
import { Zap, AlertCircle, Power, Lightbulb, Settings, Bell } from 'lucide-react'
import { useEnergy, useAllDevices, useUnreadAlerts } from '@/lib/context/EnergyContext'
import {
  calculateTotalPower,
  calculateTotalEnergyToday,
  getActiveDeviceCount,
  calculateCost
} from '@/lib/utils/energyUtils'
import StatCard from '@/components/StatCard'
import DeviceCard from '@/components/DeviceCard'
import RoomCard from '@/components/RoomCard'
import SceneButton from '@/components/SceneButton'
import EnergyChart from '@/components/EnergyChart'
import Navigation from '@/components/Navigation'
import AlertBanner from '@/components/AlertBanner'
import { Button } from '@/components/ui/button'
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip } from 'recharts'

export default function Dashboard() {
  const router = useRouter()
  const { currentHome, scenes, activateScene, toggleDevice } = useEnergy()
  const allDevices = useAllDevices()
  const unreadAlerts = useUnreadAlerts()

  if (!currentHome) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-white mb-2">Loading...</h1>
          <p className="text-slate-400">Setting up your energy monitor</p>
        </div>
      </div>
    )
  }

  const totalPower = calculateTotalPower(allDevices)
  const totalEnergyToday = calculateTotalEnergyToday(allDevices)
  const costToday = calculateCost(totalEnergyToday, currentHome.electricityRate)
  const activeDevices = getActiveDeviceCount(allDevices)
  const favoriteDevices = allDevices.filter(d => d.isFavorite)

  // Prepare pie chart data
  const pieData = allDevices
    .filter(d => d.power > 0)
    .map(d => ({
      name: d.name,
      value: d.power
    }))

  const COLORS = ['#3b82f6', '#06b6d4', '#8b5cf6', '#ec4899', '#f59e0b', '#10b981']

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 flex flex-col">
      {/* Animated background orbs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-cyan-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000" />
        <div className="absolute top-1/2 left-1/2 w-80 h-80 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000" />
      </div>

      <div className="relative z-10 md:ml-64 pb-24 md:pb-8 flex-1">
        {/* Header */}
        <header className="glass-dark sticky top-0 z-40 border-b border-slate-700/30 backdrop-blur-xl">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-gradient-to-r from-blue-500 to-cyan-400 rounded-xl">
                  <Zap className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-white">{currentHome.name}</h1>
                  <p className="text-sm text-slate-400">Real-time consumption</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => router.push('/alerts')}
                  className="relative p-2.5 hover:bg-slate-800/50 rounded-lg transition-all duration-300 text-slate-300 hover:text-white"
                >
                  <Bell className="w-5 h-5" />
                  {unreadAlerts.length > 0 && (
                    <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full text-xs text-white flex items-center justify-center font-semibold">
                      {unreadAlerts.length}
                    </span>
                  )}
                </button>
                <button
                  onClick={() => router.push('/settings')}
                  className="p-2.5 hover:bg-slate-800/50 rounded-lg transition-all duration-300 text-slate-300 hover:text-white"
                >
                  <Settings className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <StatCard
              icon={Zap}
              title="Total Power"
              value={`${(totalPower / 1000).toFixed(2)} kW`}
              subtitle="Current usage"
              trend="+12%"
              trendUp
              gradient="from-blue-500 to-cyan-400"
            />
            <StatCard
              icon={Lightbulb}
              title="Energy Today"
              value={`${totalEnergyToday.toFixed(1)} kWh`}
              subtitle="Daily consumption"
              trend="-5%"
              trendUp={false}
              gradient="from-purple-500 to-pink-400"
            />
            <StatCard
              icon={AlertCircle}
              title="Cost Today"
              value={`${currentHome.currency}${costToday.toFixed(0)}`}
              subtitle={`@ ${currentHome.currency}${currentHome.electricityRate}/kWh`}
              trend="+2%"
              trendUp
              gradient="from-orange-500 to-red-400"
            />
            <StatCard
              icon={Power}
              title="Active Devices"
              value={`${activeDevices}/${allDevices.length}`}
              subtitle="Devices online"
              trend={`+${activeDevices}`}
              trendUp
              gradient="from-green-500 to-emerald-400"
            />
          </div>

          {/* Quick Scenes */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-2xl font-bold text-white">Quick Scenes</h2>
                <p className="text-slate-400 text-sm mt-1">One-tap automation</p>
              </div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {scenes.map((scene) => (
                <SceneButton
                  key={scene.id}
                  scene={scene}
                  onActivate={() => activateScene(scene.id)}
                />
              ))}
            </div>
          </div>

          {/* Rooms Grid */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-2xl font-bold text-white">Rooms</h2>
                <p className="text-slate-400 text-sm mt-1">Manage devices by room</p>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {currentHome.rooms.map((room) => (
                <RoomCard
                  key={room.id}
                  room={room}
                  onClick={() => router.push(`/room/${room.id}`)}
                />
              ))}
            </div>
          </div>

          {/* Charts Section */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            {/* Power Graph */}
            <div className="lg:col-span-2">
              <EnergyChart />
            </div>

            {/* Device Distribution */}
            <div className="glass-dark rounded-2xl p-6 border border-slate-700/30">
              <h2 className="text-lg font-semibold text-white mb-4">Device Distribution</h2>
              {pieData.length > 0 ? (
                <>
                  <ResponsiveContainer width="100%" height={250}>
                    <PieChart>
                      <Pie
                        data={pieData}
                        dataKey="value"
                        cx="50%"
                        cy="50%"
                        outerRadius={80}
                        label
                      >
                        {pieData.map((_, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip
                        formatter={(value: number) => `${value}W`}
                        contentStyle={{
                          backgroundColor: 'rgba(15, 23, 42, 0.8)',
                          border: '1px solid rgba(100, 116, 139, 0.3)',
                          borderRadius: '8px'
                        }}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="mt-4 space-y-2">
                    {pieData.slice(0, 5).map((device, idx) => (
                      <div key={device.name} className="flex items-center gap-2">
                        <div
                          className="w-3 h-3 rounded-full"
                          style={{ backgroundColor: COLORS[idx % COLORS.length] }}
                        />
                        <span className="text-sm text-slate-300 truncate">{device.name}</span>
                      </div>
                    ))}
                  </div>
                </>
              ) : (
                <div className="flex items-center justify-center h-64">
                  <p className="text-slate-400 text-sm">No active devices</p>
                </div>
              )}
            </div>
          </div>

          {/* Favorite Devices */}
          {favoriteDevices.length > 0 && (
            <div className="mb-8">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h2 className="text-2xl font-bold text-white">⭐ Favorite Devices</h2>
                  <p className="text-slate-400 text-sm mt-1">Quick access to your most-used devices</p>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {favoriteDevices.map((device) => (
                  <DeviceCard
                    key={device.id}
                    device={device}
                    onToggle={toggleDevice}
                  />
                ))}
              </div>
            </div>
          )}

          {/* All Devices */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold text-white">All Devices</h2>
                <p className="text-slate-400 text-sm mt-1">Manage and monitor all your devices</p>
              </div>
              <Button
                className="bg-gradient-to-r from-blue-500 to-cyan-400 hover:from-blue-600 hover:to-cyan-500 text-white border-0 rounded-xl px-6 shadow-lg hover:shadow-xl hover:shadow-blue-500/20 transition-all duration-300"
                onClick={() => router.push('/devices')}
              >
                Manage Devices
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {allDevices.slice(0, 8).map((device) => (
                <DeviceCard
                  key={device.id}
                  device={device}
                  onToggle={toggleDevice}
                />
              ))}
            </div>

            {allDevices.length > 8 && (
              <div className="mt-4 text-center">
                <Button
                  variant="outline"
                  onClick={() => router.push('/devices')}
                  className="border-slate-700/30"
                >
                  View All {allDevices.length} Devices
                </Button>
              </div>
            )}
          </div>

          {/* Recent Alerts */}
          {unreadAlerts.length > 0 && (
            <div className="mb-8">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-white flex items-center gap-2">
                  <AlertCircle className="w-5 h-5 text-yellow-400" />
                  Recent Alerts
                </h2>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => router.push('/alerts')}
                  className="text-blue-400 hover:text-blue-300"
                >
                  View All
                </Button>
              </div>
              <div className="space-y-3">
                {unreadAlerts.slice(0, 3).map((alert) => (
                  <AlertBanner
                    key={alert.id}
                    type={alert.type}
                    title={alert.title}
                    message={alert.message}
                    action={alert.actionLabel}
                    onAction={() => {
                      if (alert.actionUrl) {
                        router.push(alert.actionUrl)
                      }
                    }}
                  />
                ))}
              </div>
            </div>
          )}
        </main>
      </div>

      <Navigation />
    </div>
  )
}
