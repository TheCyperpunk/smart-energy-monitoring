'use client'

// Toast Notification Component

import { useEffect } from 'react'
import { X, CheckCircle, XCircle, AlertTriangle, Info } from 'lucide-react'
import { useToast, Toast as ToastType } from '@/lib/context/ToastContext'
import { cn } from '@/lib/utils'

export default function ToastContainer() {
    const { toasts, removeToast } = useToast()

    return (
        <div className="fixed top-4 right-4 z-50 flex flex-col gap-2 max-w-md">
            {toasts.map((toast) => (
                <ToastItem key={toast.id} toast={toast} onClose={() => removeToast(toast.id)} />
            ))}
        </div>
    )
}

function ToastItem({ toast, onClose }: { toast: ToastType; onClose: () => void }) {
    const config = {
        success: {
            icon: CheckCircle,
            bgColor: 'bg-green-500/10',
            borderColor: 'border-green-500/30',
            textColor: 'text-green-300',
            iconColor: 'text-green-400'
        },
        error: {
            icon: XCircle,
            bgColor: 'bg-red-500/10',
            borderColor: 'border-red-500/30',
            textColor: 'text-red-300',
            iconColor: 'text-red-400'
        },
        warning: {
            icon: AlertTriangle,
            bgColor: 'bg-yellow-500/10',
            borderColor: 'border-yellow-500/30',
            textColor: 'text-yellow-300',
            iconColor: 'text-yellow-400'
        },
        info: {
            icon: Info,
            bgColor: 'bg-blue-500/10',
            borderColor: 'border-blue-500/30',
            textColor: 'text-blue-300',
            iconColor: 'text-blue-400'
        }
    }

    const { icon: Icon, bgColor, borderColor, textColor, iconColor } = config[toast.type]

    useEffect(() => {
        // Trigger animation
        const timer = setTimeout(() => {
            onClose()
        }, toast.duration || 3000)

        return () => clearTimeout(timer)
    }, [toast.duration, onClose])

    return (
        <div
            className={cn(
                'glass-dark rounded-xl p-4 border backdrop-blur-xl shadow-xl animate-slide-in-right',
                bgColor,
                borderColor
            )}
        >
            <div className="flex items-start gap-3">
                <Icon className={cn('w-5 h-5 flex-shrink-0 mt-0.5', iconColor)} />

                <div className="flex-1 min-w-0">
                    <p className={cn('text-sm font-semibold', textColor)}>
                        {toast.title}
                    </p>
                    {toast.message && (
                        <p className={cn('text-sm mt-1', textColor, 'opacity-90')}>
                            {toast.message}
                        </p>
                    )}
                </div>

                <button
                    onClick={onClose}
                    className={cn(
                        'p-1 rounded hover:bg-white/10 transition-colors flex-shrink-0',
                        iconColor
                    )}
                    aria-label="Close notification"
                >
                    <X className="w-4 h-4" />
                </button>
            </div>
        </div>
    )
}
