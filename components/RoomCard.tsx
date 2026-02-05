// Room Card Component

import React from 'react'
import { ChevronRight, Zap, Power } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Room } from '@/lib/types'
import { calculateTotalPower, getActiveDeviceCount } from '@/lib/utils/energyUtils'

interface RoomCardProps {
    room: Room
    onClick?: () => void
    className?: string
}

export default function RoomCard({ room, onClick, className }: RoomCardProps) {
    const totalPower = calculateTotalPower(room.devices)
    const activeDevices = getActiveDeviceCount(room.devices)
    const totalDevices = room.devices.length

    return (
        <div
            onClick={onClick}
            className={cn(
                'glass-dark rounded-2xl p-6 border border-slate-700/30 cursor-pointer',
                'transition-all duration-300 hover:scale-[1.02] hover:shadow-xl hover:shadow-blue-500/10',
                'hover:border-blue-500/30 group',
                className
            )}
        >
            <div className="flex items-start justify-between mb-4">
                <div>
                    <h3 className="text-lg font-semibold text-white mb-1 group-hover:text-blue-400 transition-colors">
                        {room.name}
                    </h3>
                    <p className="text-sm text-slate-400">
                        {activeDevices}/{totalDevices} devices active
                    </p>
                </div>
                <div className="p-2 bg-gradient-to-r from-blue-500/20 to-cyan-400/20 rounded-xl group-hover:from-blue-500/30 group-hover:to-cyan-400/30 transition-colors">
                    <Power className="w-5 h-5 text-blue-400" />
                </div>
            </div>

            <div className="space-y-3">
                {/* Power Consumption */}
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <Zap className="w-4 h-4 text-yellow-400" />
                        <span className="text-sm text-slate-300">Power</span>
                    </div>
                    <span className="text-sm font-semibold text-white">
                        {(totalPower / 1000).toFixed(2)} kW
                    </span>
                </div>

                {/* Device Count */}
                <div className="flex items-center justify-between">
                    <span className="text-sm text-slate-300">Devices</span>
                    <span className="text-sm font-semibold text-white">
                        {totalDevices}
                    </span>
                </div>

                {/* Progress Bar */}
                <div className="pt-2">
                    <div className="h-1.5 bg-slate-700/50 rounded-full overflow-hidden">
                        <div
                            className="h-full bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full transition-all duration-500"
                            style={{ width: `${(activeDevices / totalDevices) * 100}%` }}
                        />
                    </div>
                </div>
            </div>

            {/* View Details Arrow */}
            <div className="mt-4 pt-4 border-t border-slate-700/30 flex items-center justify-between text-sm">
                <span className="text-slate-400 group-hover:text-blue-400 transition-colors">
                    View details
                </span>
                <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-blue-400 group-hover:translate-x-1 transition-all" />
            </div>
        </div>
    )
}
