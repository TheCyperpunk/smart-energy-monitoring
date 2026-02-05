// Scene Button Component

import React from 'react'
import { cn } from '@/lib/utils'
import { Scene } from '@/lib/types'

interface SceneButtonProps {
    scene: Scene
    onActivate: () => void
    className?: string
}

export default function SceneButton({ scene, onActivate, className }: SceneButtonProps) {
    return (
        <button
            onClick={onActivate}
            disabled={scene.isActive}
            className={cn(
                'relative flex flex-col items-center gap-3 p-6 rounded-2xl border transition-all duration-300',
                'hover:scale-105 hover:shadow-xl group',
                scene.isActive
                    ? 'bg-gradient-to-br from-blue-500/20 to-cyan-400/20 border-blue-500/50 shadow-lg shadow-blue-500/20'
                    : 'glass-dark border-slate-700/30 hover:border-blue-500/30',
                scene.isActive && 'cursor-not-allowed',
                !scene.isActive && 'cursor-pointer',
                className
            )}
        >
            {/* Icon */}
            <div
                className={cn(
                    'text-4xl p-4 rounded-2xl transition-all duration-300',
                    scene.isActive
                        ? 'bg-gradient-to-br from-blue-500/30 to-cyan-400/30 scale-110'
                        : 'bg-slate-800/50 group-hover:bg-slate-700/50'
                )}
            >
                {scene.icon}
            </div>

            {/* Name */}
            <div className="text-center">
                <h3
                    className={cn(
                        'font-semibold text-sm mb-1 transition-colors',
                        scene.isActive ? 'text-blue-300' : 'text-white group-hover:text-blue-400'
                    )}
                >
                    {scene.name}
                </h3>
                <p className="text-xs text-slate-400 line-clamp-2">
                    {scene.description}
                </p>
            </div>

            {/* Active Indicator */}
            {scene.isActive && (
                <div className="absolute top-3 right-3">
                    <div className="flex items-center gap-1.5 px-2 py-1 bg-blue-500/20 rounded-full border border-blue-500/30">
                        <div className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-pulse" />
                        <span className="text-xs font-medium text-blue-300">Active</span>
                    </div>
                </div>
            )}

            {/* Hover Effect */}
            {!scene.isActive && (
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-blue-500/0 to-cyan-400/0 group-hover:from-blue-500/5 group-hover:to-cyan-400/5 transition-all duration-300 pointer-events-none" />
            )}
        </button>
    )
}
