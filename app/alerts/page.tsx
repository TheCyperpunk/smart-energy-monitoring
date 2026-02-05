'use client'

// Alerts & Notifications Page - Modern Redesign

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Bell, AlertCircle, AlertTriangle, Info, CheckCircle2, Settings, X, Eye } from 'lucide-react'
import { useEnergy } from '@/lib/context/EnergyContext'
import { groupAlertsByDate, formatRelativeTime } from '@/lib/utils/energyUtils'
import { AlertType, AlertPriority, Alert } from '@/lib/types'
import Navigation from '@/components/Navigation'
import { Button } from '@/components/ui/button'

export default function AlertsPage() {
    const router = useRouter()
    const { alerts, markAlertAsRead, dismissAlert } = useEnergy()
    const [filterType, setFilterType] = useState<'all' | 'unread' | 'high'>('all')
    const [selectedAlertType, setSelectedAlertType] = useState<AlertType | 'all'>('all')

    // Filter alerts
    const filteredAlerts = alerts.filter(alert => {
        const matchesReadFilter =
            filterType === 'all' ||
            (filterType === 'unread' && !alert.isRead) ||
            (filterType === 'high' && alert.priority === 'high')

        const matchesTypeFilter =
            selectedAlertType === 'all' || alert.type === selectedAlertType

        return matchesReadFilter && matchesTypeFilter
    })

    // Group by date
    const groupedAlerts = groupAlertsByDate(filteredAlerts)
    const unreadCount = alerts.filter(a => !a.isRead).length

    const handleMarkAllRead = () => {
        filteredAlerts.forEach(alert => {
            if (!alert.isRead) {
                markAlertAsRead(alert.id)
            }
        })
    }

    // Get icon and colors for alert type
    const getAlertStyle = (type: AlertType) => {
        switch (type) {
            case 'critical':
                return {
                    icon: AlertCircle,
                    iconBg: 'bg-red-500/20',
                    iconColor: 'text-red-400',
                    borderColor: 'border-red-500/30',
                    bgGradient: 'from-red-500/10 to-transparent'
                }
            case 'warning':
                return {
                    icon: AlertTriangle,
                    iconBg: 'bg-yellow-500/20',
                    iconColor: 'text-yellow-400',
                    borderColor: 'border-yellow-500/30',
                    bgGradient: 'from-yellow-500/10 to-transparent'
                }
            case 'info':
                return {
                    icon: Info,
                    iconBg: 'bg-blue-500/20',
                    iconColor: 'text-blue-400',
                    borderColor: 'border-blue-500/30',
                    bgGradient: 'from-blue-500/10 to-transparent'
                }
            case 'success':
                return {
                    icon: CheckCircle2,
                    iconBg: 'bg-green-500/20',
                    iconColor: 'text-green-400',
                    borderColor: 'border-green-500/30',
                    bgGradient: 'from-green-500/10 to-transparent'
                }
        }
    }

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
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-gradient-to-r from-blue-500 to-cyan-400 rounded-xl">
                                    <Bell className="w-6 h-6 text-white" />
                                </div>
                                <div>
                                    <h1 className="text-2xl font-bold text-white">Notifications & Alerts</h1>
                                    <p className="text-sm text-slate-400">
                                        {unreadCount} unread notification{unreadCount !== 1 ? 's' : ''}
                                    </p>
                                </div>
                            </div>
                            <div className="flex items-center gap-2">
                                <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={handleMarkAllRead}
                                    disabled={unreadCount === 0}
                                    className="border-slate-700/30 hover:bg-blue-500/10 hover:border-blue-500/30 transition-all"
                                >
                                    <CheckCircle2 className="w-4 h-4 mr-2" />
                                    Mark All Read
                                </Button>
                                <Button
                                    variant="outline"
                                    size="sm"
                                    className="border-slate-700/30 hover:bg-blue-500/10 hover:border-blue-500/30 transition-all"
                                >
                                    <Settings className="w-4 h-4" />
                                </Button>
                            </div>
                        </div>
                    </div>
                </header>

                {/* Main Content */}
                <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                    {/* Filters */}
                    <div className="flex flex-col sm:flex-row gap-4 mb-6">
                        {/* Read Status Filter */}
                        <div className="flex gap-2">
                            {(['all', 'unread', 'high'] as const).map((filter) => (
                                <button
                                    key={filter}
                                    onClick={() => setFilterType(filter)}
                                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${filterType === filter
                                        ? 'bg-gradient-to-r from-blue-500 to-cyan-400 text-white shadow-lg shadow-blue-500/20'
                                        : 'glass-dark text-slate-300 hover:text-white border border-slate-700/30 hover:border-blue-500/30'
                                        }`}
                                >
                                    {filter === 'all' && 'All'}
                                    {filter === 'unread' && 'Unread'}
                                    {filter === 'high' && 'High Priority'}
                                </button>
                            ))}
                        </div>

                        {/* Type Filter */}
                        <div className="flex gap-2 flex-wrap">
                            {(['all', 'critical', 'warning', 'info', 'success'] as const).map((type) => (
                                <button
                                    key={type}
                                    onClick={() => setSelectedAlertType(type)}
                                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${selectedAlertType === type
                                        ? 'bg-gradient-to-r from-blue-500 to-cyan-400 text-white shadow-lg shadow-blue-500/20'
                                        : 'glass-dark text-slate-300 hover:text-white border border-slate-700/30 hover:border-blue-500/30'
                                        }`}
                                >
                                    {type.charAt(0).toUpperCase() + type.slice(1)}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Recent Alerts Section */}
                    {filteredAlerts.length > 0 && (
                        <div className="mb-6">
                            <div className="flex items-center gap-2 mb-4">
                                <Bell className="w-5 h-5 text-yellow-400" />
                                <h2 className="text-lg font-semibold text-white">Recent Alerts</h2>
                                <button
                                    onClick={() => router.push('/alerts')}
                                    className="ml-auto text-sm text-blue-400 hover:text-blue-300 transition-colors"
                                >
                                    View All
                                </button>
                            </div>
                        </div>
                    )}

                    {/* Alerts List */}
                    {filteredAlerts.length > 0 ? (
                        <div className="space-y-3">
                            {filteredAlerts.slice(0, 10).map((alert, index) => {
                                const style = getAlertStyle(alert.type)
                                const Icon = style.icon

                                return (
                                    <div
                                        key={alert.id}
                                        className={`glass-dark rounded-xl p-4 border ${style.borderColor} bg-gradient-to-r ${style.bgGradient} 
                                            hover:scale-[1.01] transition-all duration-300 group cursor-pointer animate-fade-in
                                            ${!alert.isRead ? 'ring-2 ring-blue-500/30' : ''}`}
                                        style={{ animationDelay: `${index * 50}ms` }}
                                        onClick={() => {
                                            if (!alert.isRead) markAlertAsRead(alert.id)
                                            if (alert.actionUrl) router.push(alert.actionUrl)
                                        }}
                                    >
                                        <div className="flex items-start gap-4">
                                            {/* Icon */}
                                            <div className={`p-2 ${style.iconBg} rounded-lg flex-shrink-0 group-hover:scale-110 transition-transform`}>
                                                <Icon className={`w-5 h-5 ${style.iconColor}`} />
                                            </div>

                                            {/* Content */}
                                            <div className="flex-1 min-w-0">
                                                <div className="flex items-start justify-between gap-2 mb-1">
                                                    <h3 className={`font-semibold ${style.iconColor} group-hover:text-white transition-colors`}>
                                                        {alert.title}
                                                    </h3>
                                                    {!alert.isRead && (
                                                        <div className="w-2 h-2 bg-blue-500 rounded-full flex-shrink-0 mt-1.5 animate-pulse" />
                                                    )}
                                                </div>
                                                <p className="text-sm text-slate-300 mb-2">
                                                    {alert.message}
                                                </p>
                                                <div className="flex items-center justify-between">
                                                    <span className="text-xs text-slate-500">
                                                        {formatRelativeTime(alert.timestamp)}
                                                    </span>
                                                    {alert.actionLabel && (
                                                        <button
                                                            onClick={(e) => {
                                                                e.stopPropagation()
                                                                if (alert.actionUrl) router.push(alert.actionUrl)
                                                            }}
                                                            className={`text-xs font-medium ${style.iconColor} hover:underline`}
                                                        >
                                                            {alert.actionLabel}
                                                        </button>
                                                    )}
                                                </div>
                                            </div>

                                            {/* Actions */}
                                            <div className="flex items-center gap-2 flex-shrink-0">
                                                {!alert.isRead && (
                                                    <button
                                                        onClick={(e) => {
                                                            e.stopPropagation()
                                                            markAlertAsRead(alert.id)
                                                        }}
                                                        className="p-1.5 hover:bg-slate-700/50 rounded-lg transition-colors"
                                                        title="Mark as read"
                                                    >
                                                        <Eye className="w-4 h-4 text-slate-400 hover:text-white" />
                                                    </button>
                                                )}
                                                <button
                                                    onClick={(e) => {
                                                        e.stopPropagation()
                                                        dismissAlert(alert.id)
                                                    }}
                                                    className="p-1.5 hover:bg-red-500/20 rounded-lg transition-colors"
                                                    title="Dismiss"
                                                >
                                                    <X className="w-4 h-4 text-slate-400 hover:text-red-400" />
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                )
                            })}
                        </div>
                    ) : (
                        <div className="glass-dark rounded-2xl p-12 border border-slate-700/30 text-center">
                            <div className="flex flex-col items-center gap-4">
                                <div className="p-4 bg-gradient-to-br from-blue-500/20 to-cyan-400/20 rounded-full">
                                    <CheckCircle2 className="w-12 h-12 text-blue-400" />
                                </div>
                                <div>
                                    <h3 className="text-xl font-semibold text-white mb-2">All Caught Up!</h3>
                                    <p className="text-slate-400">
                                        {filterType === 'all'
                                            ? 'No notifications to display'
                                            : `No ${filterType} notifications`}
                                    </p>
                                </div>
                            </div>
                        </div>
                    )}
                </main>
            </div>

            <Navigation />
        </div>
    )
}
