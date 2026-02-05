'use client'

// Add/Edit Device Modal Component

import { useState, useEffect } from 'react'
import { X, Plus, Save } from 'lucide-react'
import { useEnergy } from '@/lib/context/EnergyContext'
import { useToast } from '@/lib/context/ToastContext'
import { Device, DeviceType, Room } from '@/lib/types'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

interface DeviceModalProps {
    isOpen: boolean
    onClose: () => void
    device?: Device // If provided, we're editing; otherwise, adding
    roomId?: string // For adding a new device to a specific room
}

export default function DeviceModal({ isOpen, onClose, device, roomId }: DeviceModalProps) {
    const { currentHome, addDevice, updateDevice } = useEnergy()
    const { showToast } = useToast()

    const [formData, setFormData] = useState({
        name: '',
        type: 'other' as DeviceType,
        basePower: 100,
        roomId: roomId || '',
        isFavorite: false
    })

    const [errors, setErrors] = useState<Record<string, string>>({})

    // Populate form when editing
    useEffect(() => {
        if (device) {
            setFormData({
                name: device.name,
                type: device.type,
                basePower: device.basePower,
                roomId: device.roomId,
                isFavorite: device.isFavorite
            })
        } else if (roomId) {
            setFormData(prev => ({ ...prev, roomId }))
        }
    }, [device, roomId])

    const deviceTypes: { value: DeviceType; label: string }[] = [
        { value: 'fan', label: 'Fan' },
        { value: 'ac', label: 'Air Conditioner' },
        { value: 'light', label: 'Light' },
        { value: 'tv', label: 'Television' },
        { value: 'refrigerator', label: 'Refrigerator' },
        { value: 'washing-machine', label: 'Washing Machine' },
        { value: 'microwave', label: 'Microwave' },
        { value: 'heater', label: 'Heater' },
        { value: 'other', label: 'Other' }
    ]

    const validate = () => {
        const newErrors: Record<string, string> = {}

        if (!formData.name.trim()) {
            newErrors.name = 'Device name is required'
        }

        if (!formData.roomId) {
            newErrors.roomId = 'Please select a room'
        }

        if (formData.basePower <= 0) {
            newErrors.basePower = 'Power rating must be greater than 0'
        }

        setErrors(newErrors)
        return Object.keys(newErrors).length === 0
    }

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()

        if (!validate()) {
            return
        }

        if (device) {
            // Update existing device
            updateDevice(device.id, {
                name: formData.name,
                type: formData.type,
                basePower: formData.basePower,
                roomId: formData.roomId,
                isFavorite: formData.isFavorite
            })
            showToast({
                type: 'success',
                title: 'Device Updated',
                message: `${formData.name} has been updated successfully`
            })
        } else {
            // Add new device
            const newDevice: Omit<Device, 'id'> = {
                name: formData.name,
                type: formData.type,
                basePower: formData.basePower,
                power: 0,
                status: 'off',
                isOnline: true,
                isFavorite: formData.isFavorite,
                lastSync: new Date().toISOString(),
                roomId: formData.roomId,
                schedule: [],
                consumption: {
                    today: 0,
                    month: 0,
                    history: []
                }
            }
            addDevice(formData.roomId, newDevice)
            showToast({
                type: 'success',
                title: 'Device Added',
                message: `${formData.name} has been added successfully`
            })
        }

        onClose()
    }

    if (!isOpen) return null

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <div className="glass-dark rounded-2xl border border-slate-700/30 w-full max-w-md max-h-[90vh] overflow-y-auto">
                {/* Header */}
                <div className="flex items-center justify-between p-6 border-b border-slate-700/30">
                    <h2 className="text-xl font-bold text-white">
                        {device ? 'Edit Device' : 'Add New Device'}
                    </h2>
                    <button
                        onClick={onClose}
                        className="p-2 hover:bg-slate-800/50 rounded-lg transition-colors"
                    >
                        <X className="w-5 h-5 text-slate-400" />
                    </button>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="p-6 space-y-4">
                    {/* Device Name */}
                    <div>
                        <Label htmlFor="deviceName" className="text-slate-300 mb-2 block">
                            Device Name *
                        </Label>
                        <Input
                            id="deviceName"
                            type="text"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            className="glass-dark border-slate-700/30"
                            placeholder="e.g., Living Room Fan"
                        />
                        {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name}</p>}
                    </div>

                    {/* Device Type */}
                    <div>
                        <Label htmlFor="deviceType" className="text-slate-300 mb-2 block">
                            Device Type *
                        </Label>
                        <select
                            id="deviceType"
                            value={formData.type}
                            onChange={(e) => setFormData({ ...formData, type: e.target.value as DeviceType })}
                            className="w-full glass-dark border border-slate-700/30 rounded-lg px-3 py-2 text-white bg-slate-900/40"
                        >
                            {deviceTypes.map((type) => (
                                <option key={type.value} value={type.value}>
                                    {type.label}
                                </option>
                            ))}
                        </select>
                    </div>

                    {/* Room Selection */}
                    <div>
                        <Label htmlFor="room" className="text-slate-300 mb-2 block">
                            Room *
                        </Label>
                        <select
                            id="room"
                            value={formData.roomId}
                            onChange={(e) => setFormData({ ...formData, roomId: e.target.value })}
                            className="w-full glass-dark border border-slate-700/30 rounded-lg px-3 py-2 text-white bg-slate-900/40"
                        >
                            <option value="">Select a room</option>
                            {currentHome?.rooms.map((room) => (
                                <option key={room.id} value={room.id}>
                                    {room.name}
                                </option>
                            ))}
                        </select>
                        {errors.roomId && <p className="text-red-400 text-xs mt-1">{errors.roomId}</p>}
                    </div>

                    {/* Power Rating */}
                    <div>
                        <Label htmlFor="basePower" className="text-slate-300 mb-2 block">
                            Rated Power (Watts) *
                        </Label>
                        <Input
                            id="basePower"
                            type="number"
                            min="1"
                            step="1"
                            value={formData.basePower}
                            onChange={(e) => setFormData({ ...formData, basePower: parseInt(e.target.value) || 0 })}
                            className="glass-dark border-slate-700/30"
                            placeholder="100"
                        />
                        {errors.basePower && <p className="text-red-400 text-xs mt-1">{errors.basePower}</p>}
                        <p className="text-xs text-slate-400 mt-1">
                            Typical power consumption when the device is on
                        </p>
                    </div>

                    {/* Favorite Toggle */}
                    <div className="flex items-center justify-between p-3 bg-slate-800/30 rounded-lg border border-slate-700/30">
                        <div>
                            <p className="text-white font-medium">Add to Favorites</p>
                            <p className="text-xs text-slate-400">Quick access from dashboard</p>
                        </div>
                        <input
                            type="checkbox"
                            checked={formData.isFavorite}
                            onChange={(e) => setFormData({ ...formData, isFavorite: e.target.checked })}
                            className="w-5 h-5 rounded accent-blue-500"
                        />
                    </div>

                    {/* Actions */}
                    <div className="flex gap-3 pt-4">
                        <Button
                            type="button"
                            variant="outline"
                            onClick={onClose}
                            className="flex-1 border-slate-700/30"
                        >
                            Cancel
                        </Button>
                        <Button
                            type="submit"
                            className="flex-1 bg-gradient-to-r from-blue-500 to-cyan-400 hover:from-blue-600 hover:to-cyan-500 text-white border-0"
                        >
                            {device ? (
                                <>
                                    <Save className="w-4 h-4 mr-2" />
                                    Save Changes
                                </>
                            ) : (
                                <>
                                    <Plus className="w-4 h-4 mr-2" />
                                    Add Device
                                </>
                            )}
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    )
}
