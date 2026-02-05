'use client'

// Room View Page - Displays all devices in a specific room

import { use } from 'react'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { ArrowLeft, Search, Power, PowerOff, Plus, Filter } from 'lucide-react'
import { useRoom, useEnergy } from '@/lib/context/EnergyContext'
import { calculateTotalPower, getActiveDeviceCount } from '@/lib/utils/energyUtils'
import DeviceCard from '@/components/DeviceCard'
import Navigation from '@/components/Navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts'

export default function RoomPage({ params }: { params: Promise<{ roomId: string }> }) {
    const resolvedParams = use(params)
    const router = useRouter()
    const room = useRoom(resolvedParams.roomId)
    const { toggleDevice } = useEnergy()
    const [searchQuery, setSearchQuery] = useState('')
    const [filterStatus, setFilterStatus] = useState<'all' | 'on' | 'off' | 'offline'>('all')

    if (!room) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 flex items-center justify-center">
                <div className="text-center">
                    <h1 className="text-2xl font-bold text-white mb-2">Room Not Found</h1>
                    <p className="text-slate-400 mb-4">The requested room could not be found.</p>
                    <Button onClick={() => router.push('/')}>
                        Go to Dashboard
                    </Button>
                </div>
            </div>
        )
    }

    const totalPower = calculateTotalPower(room.devices)
    const activeDevices = getActiveDeviceCount(room.devices)

    // Filter devices
    const filteredDevices = room.devices.filter(device => {
        const matchesSearch = device.name.toLowerCase().includes(searchQuery.toLowerCase())
        const matchesFilter =
            filterStatus === 'all' ||
            (filterStatus === 'on' && device.status === 'on') ||
            (filterStatus === 'off' && device.status === 'off') ||
            (filterStatus === 'offline' && !device.isOnline)

        return matchesSearch && matchesFilter
    })

    // Generate 7-day energy history for the room
    const roomHistory = Array.from({ length: 7 }, (_, i) => {
        const date = new Date()
        date.setDate(date.getDate() - (6 - i))
        const dayName = date.toLocaleDateString('en-US', { weekday: 'short' })

        // Sum energy from all devices for this day
        const totalEnergy = room.devices.reduce((sum, device) => {
            const dayHistory = device.consumption.history.filter(h => {
                const historyDate = new Date(h.timestamp)
                return historyDate.toDateString() === date.toDateString()
            })
            return sum + dayHistory.reduce((s, h) => s + h.energy, 0)
        }, 0)

        return {
            day: dayName,
            energy: Number(totalEnergy.toFixed(2))
        }
    })

    const handleBulkAction = (action: 'on' | 'off') => {
        filteredDevices.forEach(device => {
            if (device.isOnline && device.status !== action) {
                toggleDevice(device.id)
            }
        })
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 flex flex-col">
            {/* Animated background orbs */}
            <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
                <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob" />
                <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-cyan-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000" />
            </div>

            <div className="relative z-10 md:ml-64 pb-24 md:pb-8 flex-1">
                {/* Header */}
                <header className="glass-dark sticky top-0 z-40 border-b border-slate-700/30 backdrop-blur-xl">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <button
                                    onClick={() => router.push('/')}
                                    className="p-2 hover:bg-slate-800/50 rounded-lg transition-all duration-300 text-slate-300 hover:text-white"
                                >
                                    <ArrowLeft className="w-5 h-5" />
                                </button>
                                <div>
                                    <h1 className="text-2xl font-bold text-white">{room.name}</h1>
                                    <p className="text-sm text-slate-400">
                                        {activeDevices}/{room.devices.length} devices active
                                    </p>
                                </div>
                            </div>
                            <Button
                                className="bg-gradient-to-r from-blue-500 to-cyan-400 hover:from-blue-600 hover:to-cyan-500 text-white border-0 rounded-xl px-6"
                                onClick={() => {/* TODO: Add device modal */ }}
                            >
                                <Plus className="w-4 h-4 mr-2" />
                                Add Device
                            </Button>
                        </div>
                    </div>
                </header>

                {/* Main Content */}
                <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                    {/* Room Stats */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                        <div className="glass-dark rounded-2xl p-6 border border-slate-700/30">
                            <p className="text-sm text-slate-400 mb-1">Total Power</p>
                            <p className="text-3xl font-bold text-white">{(totalPower / 1000).toFixed(2)} kW</p>
                        </div>
                        <div className="glass-dark rounded-2xl p-6 border border-slate-700/30">
                            <p className="text-sm text-slate-400 mb-1">Active Devices</p>
                            <p className="text-3xl font-bold text-white">{activeDevices}</p>
                        </div>
                        <div className="glass-dark rounded-2xl p-6 border border-slate-700/30">
                            <p className="text-sm text-slate-400 mb-1">Total Devices</p>
                            <p className="text-3xl font-bold text-white">{room.devices.length}</p>
                        </div>
                    </div>

                    {/* Controls */}
                    <div className="flex flex-col sm:flex-row gap-4 mb-6">
                        {/* Search */}
                        <div className="relative flex-1">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                            <Input
                                type="text"
                                placeholder="Search devices..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="pl-10 glass-dark border-slate-700/30"
                            />
                        </div>

                        {/* Filter */}
                        <div className="flex gap-2">
                            {(['all', 'on', 'off', 'offline'] as const).map((status) => (
                                <button
                                    key={status}
                                    onClick={() => setFilterStatus(status)}
                                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${filterStatus === status
                                            ? 'bg-gradient-to-r from-blue-500 to-cyan-400 text-white'
                                            : 'glass-dark text-slate-300 hover:text-white border border-slate-700/30'
                                        }`}
                                >
                                    {status.charAt(0).toUpperCase() + status.slice(1)}
                                </button>
                            ))}
                        </div>

                        {/* Bulk Actions */}
                        <div className="flex gap-2">
                            <Button
                                variant="outline"
                                size="sm"
                                onClick={() => handleBulkAction('on')}
                                className="border-slate-700/30"
                            >
                                <Power className="w-4 h-4 mr-2" />
                                All On
                            </Button>
                            <Button
                                variant="outline"
                                size="sm"
                                onClick={() => handleBulkAction('off')}
                                className="border-slate-700/30"
                            >
                                <PowerOff className="w-4 h-4 mr-2" />
                                All Off
                            </Button>
                        </div>
                    </div>

                    {/* Device Grid */}
                    <div className="mb-8">
                        <h2 className="text-xl font-bold text-white mb-4">Devices</h2>
                        {filteredDevices.length > 0 ? (
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                                {filteredDevices.map((device) => (
                                    <DeviceCard
                                        key={device.id}
                                        device={device}
                                        onToggle={toggleDevice}
                                    />
                                ))}
                            </div>
                        ) : (
                            <div className="glass-dark rounded-2xl p-12 border border-slate-700/30 text-center">
                                <p className="text-slate-400">No devices found matching your criteria.</p>
                            </div>
                        )}
                    </div>

                    {/* Room Energy Chart */}
                    <div className="glass-dark rounded-2xl p-6 border border-slate-700/30">
                        <h2 className="text-lg font-semibold text-white mb-4">7-Day Energy Consumption</h2>
                        <ResponsiveContainer width="100%" height={300}>
                            <BarChart data={roomHistory}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                                <XAxis
                                    dataKey="day"
                                    stroke="#94a3b8"
                                    style={{ fontSize: '12px' }}
                                />
                                <YAxis
                                    stroke="#94a3b8"
                                    style={{ fontSize: '12px' }}
                                    label={{ value: 'kWh', angle: -90, position: 'insideLeft', fill: '#94a3b8' }}
                                />
                                <Tooltip
                                    contentStyle={{
                                        backgroundColor: 'rgba(15, 23, 42, 0.9)',
                                        border: '1px solid rgba(100, 116, 139, 0.3)',
                                        borderRadius: '8px'
                                    }}
                                    formatter={(value: number) => [`${value.toFixed(2)} kWh`, 'Energy']}
                                />
                                <Bar dataKey="energy" fill="url(#colorGradient)" radius={[8, 8, 0, 0]} />
                                <defs>
                                    <linearGradient id="colorGradient" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="0%" stopColor="#3b82f6" />
                                        <stop offset="100%" stopColor="#06b6d4" />
                                    </linearGradient>
                                </defs>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </main>
            </div>

            <Navigation />
        </div>
    )
}
