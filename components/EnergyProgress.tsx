// Energy Progress Component

import React from 'react'
import { cn } from '@/lib/utils'

interface EnergyProgressProps {
    current: number
    limit: number
    unit?: string
    showPercentage?: boolean
    label?: string
    className?: string
}

export default function EnergyProgress({
    current,
    limit,
    unit = 'kWh',
    showPercentage = true,
    label,
    className
}: EnergyProgressProps) {
    const percentage = Math.min((current / limit) * 100, 100)

    // Color based on percentage
    const getColor = () => {
        if (percentage >= 90) return 'from-red-500 to-orange-500'
        if (percentage >= 70) return 'from-yellow-500 to-orange-400'
        return 'from-green-500 to-emerald-400'
    }

    const getTextColor = () => {
        if (percentage >= 90) return 'text-red-400'
        if (percentage >= 70) return 'text-yellow-400'
        return 'text-green-400'
    }

    return (
        <div className={cn('space-y-2', className)}>
            {/* Header */}
            <div className="flex items-center justify-between text-sm">
                <span className="text-slate-300">
                    {label || 'Energy Usage'}
                </span>
                <div className="flex items-center gap-2">
                    <span className={cn('font-semibold', getTextColor())}>
                        {current.toFixed(1)} / {limit.toFixed(1)} {unit}
                    </span>
                    {showPercentage && (
                        <span className="text-slate-400">
                            ({percentage.toFixed(0)}%)
                        </span>
                    )}
                </div>
            </div>

            {/* Progress Bar */}
            <div className="h-2.5 bg-slate-700/50 rounded-full overflow-hidden">
                <div
                    className={cn(
                        'h-full bg-gradient-to-r rounded-full transition-all duration-500',
                        getColor()
                    )}
                    style={{ width: `${percentage}%` }}
                />
            </div>

            {/* Status Message */}
            {percentage >= 90 && (
                <p className="text-xs text-red-400 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 bg-red-400 rounded-full animate-pulse" />
                    Limit exceeded! Consider reducing usage.
                </p>
            )}
            {percentage >= 70 && percentage < 90 && (
                <p className="text-xs text-yellow-400 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 bg-yellow-400 rounded-full animate-pulse" />
                    Approaching limit
                </p>
            )}
        </div>
    )
}
