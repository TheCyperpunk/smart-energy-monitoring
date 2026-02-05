'use client'

// Devices Management Page - Add, Edit, Delete Devices

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Plus, Search, Filter, Edit2, Trash2, Star } from 'lucide-react'
import { useEnergy, useAllDevices } from '@/lib/context/EnergyContext'
import DeviceCard from '@/components/DeviceCard'
import Navigation from '@/components/Navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { DeviceType, DeviceStatus } from '@/lib/types'

export default function DevicesPage() {
    const router = useRouter()
    const { toggleDevice, currentHome } = useEnergy()
    const allDevices = useAllDevices()
    const [searchQuery, setSearchQuery] = useState('')
    const [filterType, setFilterType] = useState<DeviceType | 'all'>('all')
    const [filterStatus, setFilterStatus] = useState<'all' | 'on' | 'off' | 'offline'>('all')
    const [sortBy, setSortBy] = useState<'turn-on' | 'turn-off' | 'power'>('power')
    const [selectedRoom, setSelectedRoom] = useState<string | 'all'>('all')

    if (!currentHome) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 flex items-center justify-center">
                <div className="text-center">
                    <h1 className="text-2xl font-bold text-white mb-2">Loading...</h1>
                    <p className="text-slate-400">Setting up your devices</p>
                </div>
            </div>
        )
    }

    // Get unique rooms
    const rooms = Array.from(new Set(currentHome.rooms.map(r => r.name)))

    // Filter devices
    const filteredDevices = allDevices
        .filter(device => {
            const matchesSearch = device.name.toLowerCase().includes(searchQuery.toLowerCase())
            const matchesType = filterType === 'all' || device.type === filterType
            const matchesStatus =
                filterStatus === 'all' ||
                (filterStatus === 'on' && device.status === 'on') ||
                (filterStatus === 'off' && device.status === 'off') ||
                (filterStatus === 'offline' && !device.isOnline)

            // Find room name for device
            const deviceRoom = currentHome.rooms.find(r => r.devices.some(d => d.id === device.id))
            const matchesRoom = selectedRoom === 'all' || deviceRoom?.name === selectedRoom

            return matchesSearch && matchesType && matchesStatus && matchesRoom
        })
        .sort((a, b) => {
            if (sortBy === 'turn-on') {
                // Show only devices that are ON, sorted by power (highest first)
                const aIsOn = a.status === 'on' ? 1 : 0
                const bIsOn = b.status === 'on' ? 1 : 0
                if (aIsOn !== bIsOn) return bIsOn - aIsOn // ON devices first
                if (aIsOn && bIsOn) return b.power - a.power // Sort ON devices by power
                return 0
            }
            if (sortBy === 'turn-off') {
                // Show only devices that are OFF
                const aIsOff = a.status === 'off' ? 1 : 0
                const bIsOff = b.status === 'off' ? 1 : 0
                if (aIsOff !== bIsOff) return bIsOff - aIsOff // OFF devices first
                return a.name.localeCompare(b.name) // Sort OFF devices alphabetically
            }
            if (sortBy === 'power') return b.power - a.power // Highest power first
            return 0
        })

    // Group devices by room (always enabled now)
    const devicesByRoom = currentHome.rooms.reduce((acc, room) => {
        const roomDevices = filteredDevices.filter(device =>
            room.devices.some(d => d.id === device.id)
        )
        if (roomDevices.length > 0) {
            acc[room.name] = roomDevices
        }
        return acc
    }, {} as Record<string, typeof filteredDevices>)

    const deviceTypes: (DeviceType | 'all')[] = ['all', 'fan', 'ac', 'light', 'tv', 'refrigerator', 'washing-machine', 'microwave', 'heater', 'other']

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
                            <div>
                                <h1 className="text-2xl font-bold text-white">Device Management</h1>
                                <p className="text-sm text-slate-400">
                                    {filteredDevices.length} of {allDevices.length} devices
                                </p>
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
                    {/* Stats */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                        <div className="glass-dark rounded-2xl p-4 border border-slate-700/30 hover:border-blue-500/30 transition-all">
                            <p className="text-sm text-slate-400 mb-1">Total Devices</p>
                            <p className="text-2xl font-bold text-white">{allDevices.length}</p>
                        </div>
                        <div className="glass-dark rounded-2xl p-4 border border-slate-700/30 hover:border-green-500/30 transition-all">
                            <p className="text-sm text-slate-400 mb-1">Active</p>
                            <p className="text-2xl font-bold text-green-400">
                                {allDevices.filter(d => d.status === 'on').length}
                            </p>
                        </div>
                        <div className="glass-dark rounded-2xl p-4 border border-slate-700/30 hover:border-red-500/30 transition-all">
                            <p className="text-sm text-slate-400 mb-1">Offline</p>
                            <p className="text-2xl font-bold text-red-400">
                                {allDevices.filter(d => !d.isOnline).length}
                            </p>
                        </div>
                        <div className="glass-dark rounded-2xl p-4 border border-slate-700/30 hover:border-yellow-500/30 transition-all">
                            <p className="text-sm text-slate-400 mb-1">Favorites</p>
                            <p className="text-2xl font-bold text-yellow-400">
                                {allDevices.filter(d => d.isFavorite).length}
                            </p>
                        </div>
                    </div>

                    {/* Filters & Search */}
                    <div className="glass-dark rounded-2xl p-6 border border-slate-700/30 mb-6">
                        {/* Search */}
                        <div className="mb-4">
                            <div className="relative">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                                <Input
                                    type="text"
                                    placeholder="Search devices by name..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="pl-10 glass-dark border-slate-700/30"
                                />
                            </div>
                        </div>

                        {/* Room Filter */}
                        <div className="mb-4">
                            <p className="text-sm text-slate-400 mb-2">Room</p>
                            <div className="flex flex-wrap gap-2">
                                <button
                                    onClick={() => setSelectedRoom('all')}
                                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${selectedRoom === 'all'
                                        ? 'bg-gradient-to-r from-blue-500 to-cyan-400 text-white shadow-lg shadow-blue-500/20'
                                        : 'glass-dark text-slate-300 hover:text-white border border-slate-700/30 hover:border-blue-500/30'
                                        }`}
                                >
                                    All Rooms
                                </button>
                                {rooms.map((room) => (
                                    <button
                                        key={room}
                                        onClick={() => setSelectedRoom(room)}
                                        className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${selectedRoom === room
                                            ? 'bg-gradient-to-r from-blue-500 to-cyan-400 text-white shadow-lg shadow-blue-500/20'
                                            : 'glass-dark text-slate-300 hover:text-white border border-slate-700/30 hover:border-blue-500/30'
                                            }`}
                                    >
                                        {room}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Sort By - Enhanced Design */}
                        <div>
                            <p className="text-sm text-slate-400 mb-2">Sort By</p>
                            <div className="flex gap-2">
                                <button
                                    onClick={() => setSortBy('turn-on')}
                                    className={`px-6 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 ${sortBy === 'turn-on'
                                        ? 'bg-gradient-to-r from-blue-500 to-cyan-400 text-white shadow-lg shadow-blue-500/30 scale-105'
                                        : 'bg-slate-800/50 text-slate-300 hover:text-white border border-slate-700/50 hover:border-blue-500/30 hover:bg-slate-800/70'
                                        }`}
                                >
                                    Turn On
                                </button>
                                <button
                                    onClick={() => setSortBy('turn-off')}
                                    className={`px-6 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 ${sortBy === 'turn-off'
                                        ? 'bg-gradient-to-r from-blue-500 to-cyan-400 text-white shadow-lg shadow-blue-500/30 scale-105'
                                        : 'bg-slate-800/50 text-slate-300 hover:text-white border border-slate-700/50 hover:border-blue-500/30 hover:bg-slate-800/70'
                                        }`}
                                >
                                    Turn Off
                                </button>
                                <button
                                    onClick={() => setSortBy('power')}
                                    className={`px-6 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 ${sortBy === 'power'
                                        ? 'bg-gradient-to-r from-blue-500 to-cyan-400 text-white shadow-lg shadow-blue-500/30 scale-105'
                                        : 'bg-slate-800/50 text-slate-300 hover:text-white border border-slate-700/50 hover:border-blue-500/30 hover:bg-slate-800/70'
                                        }`}
                                >
                                    Power
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Device Grid - Organized by Room */}
                    <div className="space-y-6">
                        {Object.entries(devicesByRoom).map(([roomName, devices]) => (
                            <div key={roomName} className="glass-dark rounded-2xl border border-slate-700/30 overflow-hidden">
                                {/* Room Header - Static */}
                                <div className="flex items-center gap-3 p-4 border-b border-slate-700/30">
                                    <h2 className="text-xl font-bold text-white">{roomName}</h2>
                                    <span className="px-3 py-1 bg-blue-500/20 text-blue-400 rounded-full text-sm font-medium">
                                        {devices.length} {devices.length === 1 ? 'device' : 'devices'}
                                    </span>
                                </div>

                                {/* Devices Grid - Always shown */}
                                <div className="p-4">
                                    {devices.length > 0 ? (
                                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                                            {devices.map((device) => (
                                                <DeviceCard
                                                    key={device.id}
                                                    device={device}
                                                    onToggle={toggleDevice}
                                                />
                                            ))}
                                        </div>
                                    ) : (
                                        <div className="text-center py-8">
                                            <p className="text-slate-400">No devices in this room</p>
                                        </div>
                                    )}
                                </div>
                            </div>
                        ))}

                        {Object.keys(devicesByRoom).length === 0 && (
                            <div className="glass-dark rounded-2xl p-12 border border-slate-700/30 text-center">
                                <p className="text-slate-400 mb-2">No devices found</p>
                                <p className="text-sm text-slate-500">
                                    {searchQuery || filterType !== 'all' || filterStatus !== 'all'
                                        ? 'Try adjusting your filters'
                                        : 'Add your first device to get started'}
                                </p>
                            </div>
                        )}
                    </div>
                </main>
            </div>

            <Navigation />
        </div>
    )
}
