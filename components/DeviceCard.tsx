'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Wifi, WifiOff, Fan, AirVent, Lightbulb, Tv, Refrigerator, WashingMachine, Microwave, Flame, Power } from 'lucide-react'
import { Device } from '@/lib/types'

interface DeviceCardProps {
  device: Device
  onToggle: (id: string) => void
}

// Map device types to icons
const getDeviceIcon = (type: string) => {
  const iconMap: Record<string, any> = {
    fan: Fan,
    ac: AirVent,
    light: Lightbulb,
    tv: Tv,
    refrigerator: Refrigerator,
    'washing-machine': WashingMachine,
    microwave: Microwave,
    heater: Flame,
    other: Power
  }
  return iconMap[type] || Power
}

export default function DeviceCard({ device, onToggle }: DeviceCardProps) {
  const router = useRouter()
  const [isHovered, setIsHovered] = useState(false)
  const Icon = getDeviceIcon(device.type)

  const handleCardClick = (e: React.MouseEvent) => {
    // Don't navigate if clicking the toggle button
    if ((e.target as HTMLElement).closest('button')) {
      return
    }
    router.push(`/device/${device.id}`)
  }

  return (
    <div
      className="glass-dark rounded-2xl p-5 border border-slate-700/30 hover:border-blue-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/10 cursor-pointer overflow-hidden relative group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={handleCardClick}
    >
      {/* Animated background effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/0 to-cyan-400/0 group-hover:from-blue-500/5 group-hover:to-cyan-400/5 transition-all duration-300" />

      <div className="relative z-10">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className={`p-3 rounded-xl transition-all duration-300 ${device.status === 'on' ? 'bg-gradient-to-r from-blue-500 to-cyan-400 shadow-lg shadow-blue-500/30' : 'bg-slate-800/50'}`}>
            <Icon className={`w-5 h-5 transition-colors ${device.status === 'on' ? 'text-white' : 'text-slate-400'}`} />
          </div>

          <div className="flex items-center gap-2">
            {device.isFavorite && <span className="text-yellow-400">⭐</span>}
            {device.isOnline ? (
              <Wifi className="w-4 h-4 text-green-400" />
            ) : (
              <WifiOff className="w-4 h-4 text-red-400" />
            )}
          </div>
        </div>

        {/* Device Info */}
        <h3 className="text-white font-semibold mb-1 truncate">{device.name}</h3>
        <p className="text-slate-400 text-xs mb-4 uppercase">{device.type.replace('-', ' ')}</p>

        {/* Power Display */}
        <div className="mb-4 p-3 bg-slate-900/50 rounded-lg border border-slate-700/30">
          <div className="flex items-baseline gap-1">
            <span className="text-2xl font-bold text-white">{device.power}</span>
            <span className="text-slate-400 text-xs">W</span>
          </div>
          <div className="h-1.5 w-full bg-slate-700/50 rounded-full mt-2 overflow-hidden">
            <div className="h-full bg-gradient-to-r from-blue-500 to-cyan-400 transition-all duration-300" style={{ width: `${Math.min((device.power / device.basePower) * 100, 100)}%` }} />
          </div>
        </div>

        {/* Toggle Button */}
        <button
          onClick={(e) => {
            e.stopPropagation()
            onToggle(device.id)
          }}
          disabled={!device.isOnline}
          className={`w-full py-2.5 rounded-xl font-medium transition-all duration-300 transform ${device.status === 'on'
              ? 'bg-gradient-to-r from-blue-500 to-cyan-400 text-white shadow-lg shadow-blue-500/30 hover:shadow-xl hover:shadow-blue-500/40 hover:scale-105'
              : 'bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white'
            } ${!device.isOnline && 'opacity-50 cursor-not-allowed'}`}
        >
          {device.status === 'on' ? 'Turn Off' : 'Turn On'}
        </button>

        {/* Status badge */}
        <div className="mt-3 flex justify-between items-center">
          <span className={`text-xs font-medium px-2 py-1 rounded-full ${device.status === 'on' ? 'bg-green-500/20 text-green-300' : 'bg-slate-700/40 text-slate-400'}`}>
            {device.status === 'on' ? '● Active' : '○ Inactive'}
          </span>
          <span className="text-xs text-slate-500">{device.isOnline ? 'Online' : 'Offline'}</span>
        </div>
      </div>
    </div>
  )
}
