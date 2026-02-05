// Loading Spinner Component

import React from 'react'
import { cn } from '@/lib/utils'

interface LoadingSpinnerProps {
    size?: 'sm' | 'md' | 'lg' | 'xl'
    className?: string
    label?: string
}

export default function LoadingSpinner({ size = 'md', className, label }: LoadingSpinnerProps) {
    const sizeClasses = {
        sm: 'w-4 h-4 border-2',
        md: 'w-8 h-8 border-2',
        lg: 'w-12 h-12 border-3',
        xl: 'w-16 h-16 border-4'
    }

    return (
        <div className={cn('flex flex-col items-center justify-center gap-3', className)}>
            <div
                className={cn(
                    'animate-spin rounded-full border-t-transparent',
                    'border-blue-500',
                    sizeClasses[size]
                )}
                role="status"
                aria-label={label || 'Loading'}
            />
            {label && (
                <p className="text-sm text-slate-400 animate-pulse">{label}</p>
            )}
        </div>
    )
}
