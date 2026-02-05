// Alert Banner Component

import React from 'react'
import { AlertCircle, CheckCircle, Info, XCircle, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'

export type AlertBannerType = 'critical' | 'warning' | 'info' | 'success'

interface AlertBannerProps {
    type: AlertBannerType
    message: string
    title?: string
    action?: string
    onAction?: () => void
    dismissible?: boolean
    onDismiss?: () => void
    className?: string
}

export default function AlertBanner({
    type,
    message,
    title,
    action,
    onAction,
    dismissible = false,
    onDismiss,
    className
}: AlertBannerProps) {
    const config = {
        critical: {
            icon: XCircle,
            bgColor: 'bg-red-500/10',
            borderColor: 'border-red-500/20',
            textColor: 'text-red-300',
            iconColor: 'text-red-400',
            hoverBg: 'hover:bg-red-500/15'
        },
        warning: {
            icon: AlertCircle,
            bgColor: 'bg-yellow-500/10',
            borderColor: 'border-yellow-500/20',
            textColor: 'text-yellow-300',
            iconColor: 'text-yellow-400',
            hoverBg: 'hover:bg-yellow-500/15'
        },
        info: {
            icon: Info,
            bgColor: 'bg-blue-500/10',
            borderColor: 'border-blue-500/20',
            textColor: 'text-blue-300',
            iconColor: 'text-blue-400',
            hoverBg: 'hover:bg-blue-500/15'
        },
        success: {
            icon: CheckCircle,
            bgColor: 'bg-green-500/10',
            borderColor: 'border-green-500/20',
            textColor: 'text-green-300',
            iconColor: 'text-green-400',
            hoverBg: 'hover:bg-green-500/15'
        }
    }

    const { icon: Icon, bgColor, borderColor, textColor, iconColor, hoverBg } = config[type]

    return (
        <div
            className={cn(
                'flex items-start gap-3 p-4 rounded-lg border transition-colors duration-200',
                bgColor,
                borderColor,
                hoverBg,
                className
            )}
        >
            <Icon className={cn('w-5 h-5 flex-shrink-0 mt-0.5', iconColor)} />

            <div className="flex-1 min-w-0">
                {title && (
                    <p className={cn('text-sm font-semibold mb-1', textColor)}>
                        {title}
                    </p>
                )}
                <p className={cn('text-sm', textColor, !title && 'font-medium')}>
                    {message}
                </p>
            </div>

            <div className="flex items-center gap-2 flex-shrink-0">
                {action && onAction && (
                    <Button
                        size="sm"
                        variant="ghost"
                        onClick={onAction}
                        className={cn(
                            'text-xs h-7 px-3',
                            textColor,
                            'hover:bg-white/10'
                        )}
                    >
                        {action}
                    </Button>
                )}

                {dismissible && onDismiss && (
                    <button
                        onClick={onDismiss}
                        className={cn(
                            'p-1 rounded hover:bg-white/10 transition-colors',
                            iconColor
                        )}
                        aria-label="Dismiss alert"
                    >
                        <X className="w-4 h-4" />
                    </button>
                )}
            </div>
        </div>
    )
}
