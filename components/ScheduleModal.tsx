'use client'

// Schedule Management Modal Component

import { useState } from 'react'
import { X, Plus, Trash2, Clock } from 'lucide-react'
import { useToast } from '@/lib/context/ToastContext'
import { Schedule } from '@/lib/types'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import ToggleSwitch from '@/components/ToggleSwitch'

interface ScheduleModalProps {
    isOpen: boolean
    onClose: () => void
    deviceName: string
    schedules: Schedule[]
    onSave: (schedules: Schedule[]) => void
}

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

export default function ScheduleModal({ isOpen, onClose, deviceName, schedules, onSave }: ScheduleModalProps) {
    const { showToast } = useToast()
    const [localSchedules, setLocalSchedules] = useState<Schedule[]>(schedules)
    const [isAdding, setIsAdding] = useState(false)
    const [newSchedule, setNewSchedule] = useState<Omit<Schedule, 'id'>>({
        enabled: true,
        time: '09:00',
        days: [1, 2, 3, 4, 5], // Weekdays by default
        action: 'on'
    })

    const handleAddSchedule = () => {
        const schedule: Schedule = {
            ...newSchedule,
            id: `schedule-${Date.now()}`
        }
        setLocalSchedules([...localSchedules, schedule])
        setNewSchedule({
            enabled: true,
            time: '09:00',
            days: [1, 2, 3, 4, 5],
            action: 'on'
        })
        setIsAdding(false)
    }

    const handleDeleteSchedule = (id: string) => {
        setLocalSchedules(localSchedules.filter(s => s.id !== id))
    }

    const handleToggleSchedule = (id: string) => {
        setLocalSchedules(localSchedules.map(s =>
            s.id === id ? { ...s, enabled: !s.enabled } : s
        ))
    }

    const handleSave = () => {
        onSave(localSchedules)
        showToast({
            type: 'success',
            title: 'Schedules Updated',
            message: `Schedules for ${deviceName} have been saved`
        })
        onClose()
    }

    const toggleDay = (day: number, isNew: boolean = false) => {
        if (isNew) {
            setNewSchedule(prev => ({
                ...prev,
                days: prev.days.includes(day)
                    ? prev.days.filter(d => d !== day)
                    : [...prev.days, day].sort()
            }))
        }
    }

    if (!isOpen) return null

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <div className="glass-dark rounded-2xl border border-slate-700/30 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
                {/* Header */}
                <div className="flex items-center justify-between p-6 border-b border-slate-700/30">
                    <div>
                        <h2 className="text-xl font-bold text-white">Manage Schedules</h2>
                        <p className="text-sm text-slate-400 mt-1">{deviceName}</p>
                    </div>
                    <button
                        onClick={onClose}
                        className="p-2 hover:bg-slate-800/50 rounded-lg transition-colors"
                    >
                        <X className="w-5 h-5 text-slate-400" />
                    </button>
                </div>

                {/* Content */}
                <div className="p-6 space-y-4">
                    {/* Existing Schedules */}
                    {localSchedules.length > 0 && (
                        <div className="space-y-3">
                            <h3 className="text-sm font-semibold text-slate-300">Active Schedules</h3>
                            {localSchedules.map((schedule) => (
                                <div
                                    key={schedule.id}
                                    className={`glass-dark rounded-xl p-4 border transition-all ${schedule.enabled ? 'border-slate-700/30' : 'border-slate-700/20 opacity-60'
                                        }`}
                                >
                                    <div className="flex items-start justify-between">
                                        <div className="flex-1">
                                            <div className="flex items-center gap-3 mb-2">
                                                <Clock className="w-4 h-4 text-blue-400" />
                                                <span className="text-lg font-semibold text-white">{schedule.time}</span>
                                                <span className={`px-2 py-0.5 rounded text-xs font-medium ${schedule.action === 'on'
                                                        ? 'bg-green-500/20 text-green-300'
                                                        : 'bg-slate-700/40 text-slate-400'
                                                    }`}>
                                                    Turn {schedule.action}
                                                </span>
                                            </div>
                                            <div className="flex gap-1">
                                                {DAYS.map((day, index) => (
                                                    <span
                                                        key={day}
                                                        className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-medium ${schedule.days.includes(index)
                                                                ? 'bg-blue-500/20 text-blue-300 border border-blue-500/30'
                                                                : 'bg-slate-800/30 text-slate-500'
                                                            }`}
                                                    >
                                                        {day}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <ToggleSwitch
                                                checked={schedule.enabled}
                                                onChange={() => handleToggleSchedule(schedule.id)}
                                                size="sm"
                                            />
                                            <button
                                                onClick={() => handleDeleteSchedule(schedule.id)}
                                                className="p-2 hover:bg-red-500/10 rounded-lg transition-colors"
                                            >
                                                <Trash2 className="w-4 h-4 text-red-400" />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}

                    {/* Add New Schedule */}
                    {!isAdding ? (
                        <Button
                            onClick={() => setIsAdding(true)}
                            variant="outline"
                            className="w-full border-slate-700/30 border-dashed"
                        >
                            <Plus className="w-4 h-4 mr-2" />
                            Add Schedule
                        </Button>
                    ) : (
                        <div className="glass-dark rounded-xl p-4 border border-blue-500/30 bg-gradient-to-br from-blue-500/5 to-cyan-400/5">
                            <h3 className="text-sm font-semibold text-white mb-4">New Schedule</h3>

                            <div className="space-y-4">
                                {/* Time */}
                                <div>
                                    <Label className="text-slate-300 mb-2 block">Time</Label>
                                    <input
                                        type="time"
                                        value={newSchedule.time}
                                        onChange={(e) => setNewSchedule({ ...newSchedule, time: e.target.value })}
                                        className="w-full glass-dark border border-slate-700/30 rounded-lg px-3 py-2 text-white bg-slate-900/40"
                                    />
                                </div>

                                {/* Action */}
                                <div>
                                    <Label className="text-slate-300 mb-2 block">Action</Label>
                                    <div className="flex gap-2">
                                        <button
                                            type="button"
                                            onClick={() => setNewSchedule({ ...newSchedule, action: 'on' })}
                                            className={`flex-1 py-2 rounded-lg font-medium transition-all ${newSchedule.action === 'on'
                                                    ? 'bg-green-500/20 text-green-300 border-2 border-green-500/50'
                                                    : 'glass-dark text-slate-300 border border-slate-700/30'
                                                }`}
                                        >
                                            Turn On
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => setNewSchedule({ ...newSchedule, action: 'off' })}
                                            className={`flex-1 py-2 rounded-lg font-medium transition-all ${newSchedule.action === 'off'
                                                    ? 'bg-slate-700/40 text-white border-2 border-slate-500/50'
                                                    : 'glass-dark text-slate-300 border border-slate-700/30'
                                                }`}
                                        >
                                            Turn Off
                                        </button>
                                    </div>
                                </div>

                                {/* Days */}
                                <div>
                                    <Label className="text-slate-300 mb-2 block">Repeat On</Label>
                                    <div className="flex gap-2">
                                        {DAYS.map((day, index) => (
                                            <button
                                                key={day}
                                                type="button"
                                                onClick={() => toggleDay(index, true)}
                                                className={`flex-1 h-10 rounded-lg text-sm font-medium transition-all ${newSchedule.days.includes(index)
                                                        ? 'bg-blue-500/20 text-blue-300 border-2 border-blue-500/50'
                                                        : 'glass-dark text-slate-400 border border-slate-700/30'
                                                    }`}
                                            >
                                                {day}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                {/* Actions */}
                                <div className="flex gap-2 pt-2">
                                    <Button
                                        type="button"
                                        variant="outline"
                                        onClick={() => setIsAdding(false)}
                                        className="flex-1 border-slate-700/30"
                                    >
                                        Cancel
                                    </Button>
                                    <Button
                                        type="button"
                                        onClick={handleAddSchedule}
                                        disabled={newSchedule.days.length === 0}
                                        className="flex-1 bg-gradient-to-r from-blue-500 to-cyan-400 hover:from-blue-600 hover:to-cyan-500 text-white border-0"
                                    >
                                        <Plus className="w-4 h-4 mr-2" />
                                        Add
                                    </Button>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Empty State */}
                    {localSchedules.length === 0 && !isAdding && (
                        <div className="text-center py-8">
                            <Clock className="w-12 h-12 text-slate-600 mx-auto mb-3" />
                            <p className="text-slate-400 mb-2">No schedules yet</p>
                            <p className="text-sm text-slate-500">Add a schedule to automate this device</p>
                        </div>
                    )}
                </div>

                {/* Footer */}
                <div className="flex gap-3 p-6 border-t border-slate-700/30">
                    <Button
                        variant="outline"
                        onClick={onClose}
                        className="flex-1 border-slate-700/30"
                    >
                        Cancel
                    </Button>
                    <Button
                        onClick={handleSave}
                        className="flex-1 bg-gradient-to-r from-blue-500 to-cyan-400 hover:from-blue-600 hover:to-cyan-500 text-white border-0"
                    >
                        Save Schedules
                    </Button>
                </div>
            </div>
        </div>
    )
}
