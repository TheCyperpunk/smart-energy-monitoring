// Skeleton Card Component for Loading States

import React from 'react'
import { cn } from '@/lib/utils'

interface SkeletonCardProps {
    variant?: 'stat' | 'device' | 'room' | 'default'
    className?: string
}

export default function SkeletonCard({ variant = 'default', className }: SkeletonCardProps) {
    const baseClasses = 'glass-dark rounded-2xl border border-slate-700/30 animate-pulse'

    if (variant === 'stat') {
        return (
            <div className={cn(baseClasses, 'p-6', className)}>
                <div className="flex items-start justify-between mb-4">
                    <div className="w-10 h-10 bg-slate-700/50 rounded-xl" />
                    <div className="w-12 h-5 bg-slate-700/50 rounded" />
                </div>
                <div className="space-y-2">
                    <div className="w-24 h-8 bg-slate-700/50 rounded" />
                    <div className="w-32 h-4 bg-slate-700/50 rounded" />
                </div>
            </div>
        )
    }

    if (variant === 'device') {
        return (
            <div className={cn(baseClasses, 'p-6', className)}>
                <div className="flex items-start justify-between mb-4">
                    <div>
                        <div className="w-24 h-5 bg-slate-700/50 rounded mb-2" />
                        <div className="w-16 h-4 bg-slate-700/50 rounded" />
                    </div>
                    <div className="w-8 h-8 bg-slate-700/50 rounded-full" />
                </div>
                <div className="space-y-3">
                    <div className="w-full h-2 bg-slate-700/50 rounded-full" />
                    <div className="w-20 h-8 bg-slate-700/50 rounded-lg" />
                </div>
            </div>
        )
    }

    if (variant === 'room') {
        return (
            <div className={cn(baseClasses, 'p-6', className)}>
                <div className="flex items-start justify-between mb-4">
                    <div>
                        <div className="w-28 h-6 bg-slate-700/50 rounded mb-2" />
                        <div className="w-20 h-4 bg-slate-700/50 rounded" />
                    </div>
                    <div className="w-10 h-10 bg-slate-700/50 rounded-xl" />
                </div>
                <div className="space-y-3">
                    <div className="flex justify-between">
                        <div className="w-16 h-4 bg-slate-700/50 rounded" />
                        <div className="w-12 h-4 bg-slate-700/50 rounded" />
                    </div>
                    <div className="flex justify-between">
                        <div className="w-16 h-4 bg-slate-700/50 rounded" />
                        <div className="w-8 h-4 bg-slate-700/50 rounded" />
                    </div>
                    <div className="w-full h-1.5 bg-slate-700/50 rounded-full" />
                </div>
            </div>
        )
    }

    return (
        <div className={cn(baseClasses, 'p-6', className)}>
            <div className="space-y-4">
                <div className="w-3/4 h-6 bg-slate-700/50 rounded" />
                <div className="w-full h-4 bg-slate-700/50 rounded" />
                <div className="w-5/6 h-4 bg-slate-700/50 rounded" />
            </div>
        </div>
    )
}
