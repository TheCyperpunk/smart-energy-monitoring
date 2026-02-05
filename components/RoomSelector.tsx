// Room Selector Component

import React from 'react'
import { Check, ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Room } from '@/lib/types'
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select'

interface RoomSelectorProps {
    rooms: Room[]
    selected: string | null
    onChange: (roomId: string) => void
    placeholder?: string
    className?: string
}

export default function RoomSelector({
    rooms,
    selected,
    onChange,
    placeholder = 'Select a room',
    className
}: RoomSelectorProps) {
    const selectedRoom = rooms.find(r => r.id === selected)

    return (
        <Select value={selected || undefined} onValueChange={onChange}>
            <SelectTrigger className={cn('glass-dark border-slate-700/30', className)}>
                <SelectValue placeholder={placeholder}>
                    {selectedRoom && (
                        <div className="flex items-center gap-2">
                            <span className="font-medium">{selectedRoom.name}</span>
                            <span className="text-xs text-slate-400">
                                ({selectedRoom.devices.length} devices)
                            </span>
                        </div>
                    )}
                </SelectValue>
            </SelectTrigger>
            <SelectContent className="glass-dark border-slate-700/30">
                {rooms.map((room) => (
                    <SelectItem
                        key={room.id}
                        value={room.id}
                        className="cursor-pointer hover:bg-slate-800/50"
                    >
                        <div className="flex items-center justify-between w-full gap-4">
                            <div className="flex items-center gap-2">
                                <span className="font-medium">{room.name}</span>
                                <span className="text-xs text-slate-400">
                                    ({room.devices.length} devices)
                                </span>
                            </div>
                            {selected === room.id && (
                                <Check className="w-4 h-4 text-blue-400" />
                            )}
                        </div>
                    </SelectItem>
                ))}
            </SelectContent>
        </Select>
    )
}
