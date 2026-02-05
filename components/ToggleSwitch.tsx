// Reusable Toggle Switch Component

import React from 'react'
import { cn } from '@/lib/utils'

interface ToggleSwitchProps {
    checked: boolean
    onChange: (checked: boolean) => void
    size?: 'sm' | 'md' | 'lg'
    color?: 'blue' | 'green' | 'purple' | 'cyan'
    disabled?: boolean
    label?: string
    className?: string
}

export default function ToggleSwitch({
    checked,
    onChange,
    size = 'md',
    color = 'blue',
    disabled = false,
    label,
    className
}: ToggleSwitchProps) {
    const sizeClasses = {
        sm: 'w-9 h-5',
        md: 'w-11 h-6',
        lg: 'w-14 h-7'
    }

    const dotSizeClasses = {
        sm: 'w-4 h-4',
        md: 'w-5 h-5',
        lg: 'w-6 h-6'
    }

    const translateClasses = {
        sm: 'translate-x-4',
        md: 'translate-x-5',
        lg: 'translate-x-7'
    }

    const colorClasses = {
        blue: 'bg-gradient-to-r from-blue-500 to-cyan-400',
        green: 'bg-gradient-to-r from-green-500 to-emerald-400',
        purple: 'bg-gradient-to-r from-purple-500 to-pink-400',
        cyan: 'bg-gradient-to-r from-cyan-500 to-blue-400'
    }

    return (
        <div className={cn('flex items-center gap-3', className)}>
            <button
                type="button"
                role="switch"
                aria-checked={checked}
                aria-label={label || 'Toggle switch'}
                disabled={disabled}
                onClick={() => !disabled && onChange(!checked)}
                className={cn(
                    'relative inline-flex items-center rounded-full transition-all duration-300 ease-in-out',
                    sizeClasses[size],
                    checked ? colorClasses[color] : 'bg-slate-700',
                    disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer hover:shadow-lg',
                    checked && !disabled && 'shadow-lg shadow-blue-500/30'
                )}
            >
                <span
                    className={cn(
                        'inline-block transform rounded-full bg-white transition-transform duration-300 ease-in-out',
                        dotSizeClasses[size],
                        checked ? translateClasses[size] : 'translate-x-0.5'
                    )}
                />
            </button>
            {label && (
                <span className={cn(
                    'text-sm font-medium',
                    disabled ? 'text-slate-500' : 'text-slate-200'
                )}>
                    {label}
                </span>
            )}
        </div>
    )
}
