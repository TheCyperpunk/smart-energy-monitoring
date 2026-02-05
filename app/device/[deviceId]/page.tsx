'use client'

// Device Detail Page - Comprehensive device management

import { use, useState } from 'react'
import { useRouter } from 'next/navigation'
import { ArrowLeft, Edit2, Trash2, Zap, Calendar, AlertTriangle, Info } from 'lucide-react'
import { useDevice, useEnergy } from '@/lib/context/EnergyContext'
import { calculateCost } from '@/lib/utils/energyUtils'
import Navigation from '@/components/Navigation'
import ToggleSwitch from '@/components/ToggleSwitch'
import EnergyProgress from '@/components/EnergyProgress'
import DeviceModal from '@/components/DeviceModal'
import ScheduleModal from '@/components/ScheduleModal'
import LimitModal from '@/components/LimitModal'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts'

export default function DevicePage({ params }: { params: Promise<{ deviceId: string }> }) {
    const resolvedParams = use(params)
    const router = useRouter()
    const device = useDevice(resolvedParams.deviceId)
    const { toggleDevice, updateDevice, deleteDevice, currentHome } = useEnergy()
    const [timeRange, setTimeRange] = useState<'24h' | '7d' | '30d'>('24h')
    const [isEditModalOpen, setIsEditModalOpen] = useState(false)
    const [isScheduleModalOpen, setIsScheduleModalOpen] = useState(false)
    const [isLimitModalOpen, setIsLimitModalOpen] = useState(false)

    if (!device || !currentHome) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 flex items-center justify-center">
                <div className="text-center">
                    <h1 className="text-2xl font-bold text-white mb-2">Device Not Found</h1>
                    <p className="text-slate-400 mb-4">The requested device could not be found.</p>
                    <Button onClick={() => router.push('/')}>Go to Dashboard</Button>
                </div>
            </div>
        )
    }

    // Prepare chart data based on time range
    const getChartData = () => {
        const history = device.consumption.history
        const now = new Date()
        let hoursToShow = 24

        if (timeRange === '7d') hoursToShow = 24 * 7
        if (timeRange === '30d') hoursToShow = 24 * 30

        return history.slice(-hoursToShow).map(h => ({
            time: new Date(h.timestamp).toLocaleString('en-US', {
                month: 'short',
                day: 'numeric',
                hour: timeRange === '24h' ? 'numeric' : undefined
            }),
            power: h.power,
            energy: h.energy
        }))
    }

    const chartData = getChartData()

    const handleDelete = () => {
        if (confirm(`Are you sure you want to delete ${device.name}?`)) {
            deleteDevice(device.id)
            router.push('/')
        }
    }

    const handleToggleFavorite = () => {
        updateDevice(device.id, { isFavorite: !device.isFavorite })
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
                            <div className="flex items-center gap-4">
                                <button
                                    onClick={() => router.back()}
                                    className="p-2 hover:bg-slate-800/50 rounded-lg transition-all duration-300 text-slate-300 hover:text-white"
                                >
                                    <ArrowLeft className="w-5 h-5" />
                                </button>
                                <div>
                                    <h1 className="text-2xl font-bold text-white">{device.name}</h1>
                                    <p className="text-sm text-slate-400 capitalize">{device.type}</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-2">
                                <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={handleToggleFavorite}
                                    className="border-slate-700/30"
                                >
                                    {device.isFavorite ? '⭐' : '☆'} Favorite
                                </Button>
                                <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={() => setIsEditModalOpen(true)}
                                    className="border-slate-700/30"
                                >
                                    <Edit2 className="w-4 h-4" />
                                </Button>
                                <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={handleDelete}
                                    className="border-red-500/30 text-red-400 hover:bg-red-500/10"
                                >
                                    <Trash2 className="w-4 h-4" />
                                </Button>
                            </div>
                        </div>
                    </div>
                </header>

                {/* Main Content */}
                <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                    {/* Large Toggle Control */}
                    <div className="glass-dark rounded-2xl p-8 border border-slate-700/30 mb-8 text-center">
                        <div className="flex flex-col items-center gap-6">
                            <div className={`p-6 rounded-full ${device.status === 'on' ? 'bg-gradient-to-br from-blue-500/20 to-cyan-400/20' : 'bg-slate-800/50'}`}>
                                <Zap className={`w-16 h-16 ${device.status === 'on' ? 'text-blue-400' : 'text-slate-500'}`} />
                            </div>

                            <div>
                                <p className="text-sm text-slate-400 mb-2">Current Status</p>
                                <p className={`text-3xl font-bold mb-4 ${device.status === 'on' ? 'text-green-400' : 'text-slate-400'}`}>
                                    {device.status.toUpperCase()}
                                </p>
                                <ToggleSwitch
                                    checked={device.status === 'on'}
                                    onChange={() => toggleDevice(device.id)}
                                    size="lg"
                                    disabled={!device.isOnline}
                                />
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full mt-4">
                                <div className="text-center">
                                    <p className="text-sm text-slate-400 mb-1">Power Now</p>
                                    <p className="text-2xl font-bold text-white">{device.power}W</p>
                                </div>
                                <div className="text-center">
                                    <p className="text-sm text-slate-400 mb-1">Today</p>
                                    <p className="text-2xl font-bold text-white">{device.consumption.today.toFixed(2)} kWh</p>
                                </div>
                                <div className="text-center">
                                    <p className="text-sm text-slate-400 mb-1">This Month</p>
                                    <p className="text-2xl font-bold text-white">{device.consumption.month.toFixed(2)} kWh</p>
                                </div>
                            </div>

                            {!device.isOnline && (
                                <div className="w-full p-4 bg-red-500/10 border border-red-500/20 rounded-lg">
                                    <p className="text-sm text-red-400 flex items-center gap-2 justify-center">
                                        <AlertTriangle className="w-4 h-4" />
                                        Device is offline
                                    </p>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Power History Chart */}
                    <div className="glass-dark rounded-2xl p-6 border border-slate-700/30 mb-8">
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="text-lg font-semibold text-white">Power History</h2>
                            <div className="flex gap-2">
                                {(['24h', '7d', '30d'] as const).map((range) => (
                                    <button
                                        key={range}
                                        onClick={() => setTimeRange(range)}
                                        className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${timeRange === range
                                            ? 'bg-gradient-to-r from-blue-500 to-cyan-400 text-white'
                                            : 'glass-dark text-slate-300 hover:text-white'
                                            }`}
                                    >
                                        {range}
                                    </button>
                                ))}
                            </div>
                        </div>
                        <ResponsiveContainer width="100%" height={300}>
                            <LineChart data={chartData}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                                <XAxis
                                    dataKey="time"
                                    stroke="#94a3b8"
                                    style={{ fontSize: '12px' }}
                                />
                                <YAxis
                                    stroke="#94a3b8"
                                    style={{ fontSize: '12px' }}
                                    label={{ value: 'Watts', angle: -90, position: 'insideLeft', fill: '#94a3b8' }}
                                />
                                <Tooltip
                                    contentStyle={{
                                        backgroundColor: 'rgba(15, 23, 42, 0.9)',
                                        border: '1px solid rgba(100, 116, 139, 0.3)',
                                        borderRadius: '8px'
                                    }}
                                />
                                <Line
                                    type="monotone"
                                    dataKey="power"
                                    stroke="#3b82f6"
                                    strokeWidth={2}
                                    dot={false}
                                />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>

                    {/* Tabs */}
                    <Tabs defaultValue="schedule" className="w-full">
                        <TabsList className="glass-dark border border-slate-700/30 mb-6">
                            <TabsTrigger value="schedule" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-cyan-400">
                                <Calendar className="w-4 h-4 mr-2" />
                                Schedule
                            </TabsTrigger>
                            <TabsTrigger value="limits" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-cyan-400">
                                <AlertTriangle className="w-4 h-4 mr-2" />
                                Limits
                            </TabsTrigger>
                            <TabsTrigger value="info" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-cyan-400">
                                <Info className="w-4 h-4 mr-2" />
                                Info
                            </TabsTrigger>
                        </TabsList>

                        <TabsContent value="schedule">
                            <div className="glass-dark rounded-2xl p-6 border border-slate-700/30">
                                <div className="flex items-center justify-between mb-6">
                                    <h3 className="text-lg font-semibold text-white">Scheduled Actions</h3>
                                    <Button
                                        size="sm"
                                        onClick={() => setIsScheduleModalOpen(true)}
                                        className="bg-gradient-to-r from-blue-500 to-cyan-400"
                                    >
                                        Manage Schedules
                                    </Button>
                                </div>

                                {device.schedule.length > 0 ? (
                                    <div className="space-y-3">
                                        {device.schedule.map((schedule) => (
                                            <div
                                                key={schedule.id}
                                                className="flex items-center justify-between p-4 bg-slate-800/30 rounded-lg border border-slate-700/30"
                                            >
                                                <div>
                                                    <p className="text-white font-medium">{schedule.time} - Turn {schedule.action}</p>
                                                    <p className="text-sm text-slate-400">
                                                        {schedule.days.map(d => ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][d]).join(', ')}
                                                    </p>
                                                </div>
                                                <ToggleSwitch
                                                    checked={schedule.enabled}
                                                    onChange={() => {/* TODO: Toggle schedule */ }}
                                                    size="sm"
                                                />
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <p className="text-center text-slate-400 py-8">No schedules configured</p>
                                )}
                            </div>
                        </TabsContent>

                        <TabsContent value="limits">
                            <div className="glass-dark rounded-2xl p-6 border border-slate-700/30">
                                <h3 className="text-lg font-semibold text-white mb-6">Energy Limits</h3>

                                {device.limit ? (
                                    <div className="space-y-6">
                                        <EnergyProgress
                                            current={device.consumption.today}
                                            limit={device.limit.dailyEnergyLimit}
                                            label="Daily Energy Limit"
                                            showPercentage
                                        />

                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            <div className="p-4 bg-slate-800/30 rounded-lg">
                                                <p className="text-sm text-slate-400 mb-1">Auto Shutoff</p>
                                                <p className="text-lg font-semibold text-white">
                                                    {device.limit.autoShutoff ? 'Enabled' : 'Disabled'}
                                                </p>
                                            </div>
                                            <div className="p-4 bg-slate-800/30 rounded-lg">
                                                <p className="text-sm text-slate-400 mb-1">Warning Threshold</p>
                                                <p className="text-lg font-semibold text-white">{device.limit.warningThreshold}%</p>
                                            </div>
                                        </div>
                                    </div>
                                ) : (
                                    <div className="text-center py-8">
                                        <p className="text-slate-400 mb-4">No limits configured</p>
                                        <Button
                                            size="sm"
                                            onClick={() => setIsLimitModalOpen(true)}
                                            className="bg-gradient-to-r from-blue-500 to-cyan-400"
                                        >
                                            Set Limit
                                        </Button>
                                    </div>
                                )}

                                {device.limit && (
                                    <div className="mt-4">
                                        <Button
                                            size="sm"
                                            variant="outline"
                                            onClick={() => setIsLimitModalOpen(true)}
                                            className="border-slate-700/30"
                                        >
                                            Edit Limits
                                        </Button>
                                    </div>
                                )}
                            </div>
                        </TabsContent>

                        <TabsContent value="info">
                            <div className="glass-dark rounded-2xl p-6 border border-slate-700/30">
                                <h3 className="text-lg font-semibold text-white mb-6">Device Information</h3>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="p-4 bg-slate-800/30 rounded-lg">
                                        <p className="text-sm text-slate-400 mb-1">Device Type</p>
                                        <p className="text-lg font-semibold text-white capitalize">{device.type}</p>
                                    </div>
                                    <div className="p-4 bg-slate-800/30 rounded-lg">
                                        <p className="text-sm text-slate-400 mb-1">Rated Power</p>
                                        <p className="text-lg font-semibold text-white">{device.basePower}W</p>
                                    </div>
                                    <div className="p-4 bg-slate-800/30 rounded-lg">
                                        <p className="text-sm text-slate-400 mb-1">Smart Switch ID</p>
                                        <p className="text-lg font-semibold text-white">{device.smartSwitchId || 'N/A'}</p>
                                    </div>
                                    <div className="p-4 bg-slate-800/30 rounded-lg">
                                        <p className="text-sm text-slate-400 mb-1">Firmware Version</p>
                                        <p className="text-lg font-semibold text-white">{device.firmwareVersion || 'N/A'}</p>
                                    </div>
                                    <div className="p-4 bg-slate-800/30 rounded-lg">
                                        <p className="text-sm text-slate-400 mb-1">Connection Status</p>
                                        <p className={`text-lg font-semibold ${device.isOnline ? 'text-green-400' : 'text-red-400'}`}>
                                            {device.isOnline ? 'Online' : 'Offline'}
                                        </p>
                                    </div>
                                    <div className="p-4 bg-slate-800/30 rounded-lg">
                                        <p className="text-sm text-slate-400 mb-1">Last Sync</p>
                                        <p className="text-lg font-semibold text-white">
                                            {new Date(device.lastSync).toLocaleString()}
                                        </p>
                                    </div>
                                    <div className="p-4 bg-slate-800/30 rounded-lg md:col-span-2">
                                        <p className="text-sm text-slate-400 mb-1">Lifetime Energy Consumption</p>
                                        <p className="text-lg font-semibold text-white">
                                            {device.consumption.month.toFixed(2)} kWh (₹{calculateCost(device.consumption.month, currentHome.electricityRate).toFixed(2)})
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </TabsContent>
                    </Tabs>
                </main>
            </div>

            <Navigation />

            {/* Modals */}
            <DeviceModal
                isOpen={isEditModalOpen}
                onClose={() => setIsEditModalOpen(false)}
                device={device}
            />

            <ScheduleModal
                isOpen={isScheduleModalOpen}
                onClose={() => setIsScheduleModalOpen(false)}
                deviceName={device.name}
                schedules={device.schedule}
                onSave={(schedules) => {
                    updateDevice(device.id, { schedule: schedules })
                    setIsScheduleModalOpen(false)
                }}
            />

            <LimitModal
                isOpen={isLimitModalOpen}
                onClose={() => setIsLimitModalOpen(false)}
                deviceName={device.name}
                currentLimit={device.limit}
                onSave={(limit) => {
                    updateDevice(device.id, { limit })
                    setIsLimitModalOpen(false)
                }}
            />
        </div>
    )
}
