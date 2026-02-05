'use client'

// Limit Configuration Modal Component

import { useState } from 'react'
import { X, Save, AlertTriangle } from 'lucide-react'
import { useToast } from '@/lib/context/ToastContext'
import { DeviceLimit } from '@/lib/types'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import ToggleSwitch from '@/components/ToggleSwitch'

interface LimitModalProps {
    isOpen: boolean
    onClose: () => void
    deviceName: string
    currentLimit?: DeviceLimit
    onSave: (limit: DeviceLimit) => void
}

export default function LimitModal({ isOpen, onClose, deviceName, currentLimit, onSave }: LimitModalProps) {
    const { showToast } = useToast()
    const [limit, setLimit] = useState<DeviceLimit>(
        currentLimit || {
            dailyEnergyLimit: 5,
            autoShutoff: false,
            warningThreshold: 80
        }
    )

    const handleSave = () => {
        onSave(limit)
        showToast({
            type: 'success',
            title: 'Limits Updated',
            message: `Energy limits for ${deviceName} have been saved`
        })
        onClose()
    }

    if (!isOpen) return null

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <div className="glass-dark rounded-2xl border border-slate-700/30 w-full max-w-md">
                {/* Header */}
                <div className="flex items-center justify-between p-6 border-b border-slate-700/30">
                    <div>
                        <h2 className="text-xl font-bold text-white">Energy Limits</h2>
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
                <div className="p-6 space-y-6">
                    {/* Daily Energy Limit */}
                    <div>
                        <Label htmlFor="dailyLimit" className="text-slate-300 mb-2 block">
                            Daily Energy Limit (kWh)
                        </Label>
                        <Input
                            id="dailyLimit"
                            type="number"
                            min="0.1"
                            step="0.1"
                            value={limit.dailyEnergyLimit}
                            onChange={(e) => setLimit({ ...limit, dailyEnergyLimit: parseFloat(e.target.value) || 0 })}
                            className="glass-dark border-slate-700/30"
                        />
                        <p className="text-xs text-slate-400 mt-1">
                            Maximum energy consumption allowed per day
                        </p>
                    </div>

                    {/* Warning Threshold */}
                    <div>
                        <Label htmlFor="threshold" className="text-slate-300 mb-3 block">
                            Warning Threshold
                            <span className="text-sm text-slate-400 ml-2">({limit.warningThreshold}%)</span>
                        </Label>
                        <input
                            id="threshold"
                            type="range"
                            min="50"
                            max="100"
                            value={limit.warningThreshold}
                            onChange={(e) => setLimit({ ...limit, warningThreshold: parseInt(e.target.value) })}
                            className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-yellow-500"
                        />
                        <div className="flex justify-between text-xs text-slate-400 mt-1">
                            <span>50%</span>
                            <span>75%</span>
                            <span>100%</span>
                        </div>
                        <p className="text-xs text-slate-400 mt-2">
                            Get notified when usage exceeds {limit.warningThreshold}% of daily limit
                        </p>
                    </div>

                    {/* Auto Shutoff */}
                    <div className="p-4 bg-gradient-to-br from-red-500/10 to-orange-500/10 rounded-xl border border-red-500/20">
                        <div className="flex items-start justify-between mb-2">
                            <div className="flex-1">
                                <div className="flex items-center gap-2 mb-1">
                                    <AlertTriangle className="w-4 h-4 text-red-400" />
                                    <p className="text-white font-medium">Auto Shutoff</p>
                                </div>
                                <p className="text-sm text-slate-400">
                                    Automatically turn off device when daily limit is reached
                                </p>
                            </div>
                            <ToggleSwitch
                                checked={limit.autoShutoff}
                                onChange={(checked) => setLimit({ ...limit, autoShutoff: checked })}
                                color="purple"
                            />
                        </div>
                        {limit.autoShutoff && (
                            <div className="mt-3 p-2 bg-red-500/10 rounded-lg border border-red-500/20">
                                <p className="text-xs text-red-300">
                                    ⚠️ Device will be turned off automatically when it reaches {limit.dailyEnergyLimit} kWh per day
                                </p>
                            </div>
                        )}
                    </div>

                    {/* Preview */}
                    <div className="glass-dark rounded-xl p-4 border border-slate-700/30">
                        <h3 className="text-sm font-semibold text-white mb-3">Summary</h3>
                        <div className="space-y-2 text-sm">
                            <div className="flex justify-between">
                                <span className="text-slate-400">Daily Limit:</span>
                                <span className="text-white font-medium">{limit.dailyEnergyLimit} kWh</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-slate-400">Warning at:</span>
                                <span className="text-yellow-400 font-medium">
                                    {(limit.dailyEnergyLimit * limit.warningThreshold / 100).toFixed(2)} kWh ({limit.warningThreshold}%)
                                </span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-slate-400">Auto Shutoff:</span>
                                <span className={`font-medium ${limit.autoShutoff ? 'text-red-400' : 'text-slate-500'}`}>
                                    {limit.autoShutoff ? 'Enabled' : 'Disabled'}
                                </span>
                            </div>
                        </div>
                    </div>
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
                        <Save className="w-4 h-4 mr-2" />
                        Save Limits
                    </Button>
                </div>
            </div>
        </div>
    )
}
