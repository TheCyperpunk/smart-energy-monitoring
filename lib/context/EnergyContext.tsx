'use client'

// Global state management using React Context API

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import {
    Home,
    Device,
    Alert,
    Automation,
    Scene,
    User,
    EnergyContextType,
    UserPreferences,
    Room
} from '../types'
import { mockHomes, mockScenes, mockAutomations, mockUser, mockAlerts } from '../data/mockData'
import {
    generateAlerts,
    simulatePowerFluctuation,
    calculateEnergyScore,
    calculateTotalEnergyMonth
} from '../utils/energyUtils'

const EnergyContext = createContext<EnergyContextType | undefined>(undefined)

export function EnergyProvider({ children }: { children: ReactNode }) {
    const [homes, setHomes] = useState<Home[]>(mockHomes)
    const [currentHome, setCurrentHomeState] = useState<Home | null>(mockHomes[0])
    const [alerts, setAlerts] = useState<Alert[]>(mockAlerts)
    const [automations, setAutomations] = useState<Automation[]>(mockAutomations)
    const [scenes, setScenes] = useState<Scene[]>(mockScenes)
    const [user, setUser] = useState<User>(mockUser)

    // Real-time power simulation - updates every 3 seconds
    useEffect(() => {
        const interval = setInterval(() => {
            setHomes(prevHomes =>
                prevHomes.map(home => ({
                    ...home,
                    rooms: home.rooms.map(room => ({
                        ...room,
                        devices: room.devices.map(device => ({
                            ...device,
                            power: simulatePowerFluctuation(device.basePower, device.status),
                            lastSync: new Date().toISOString()
                        }))
                    }))
                }))
            )
        }, 3000)

        return () => clearInterval(interval)
    }, [])

    // Alert generation - runs every minute
    useEffect(() => {
        const checkAlerts = () => {
            if (!currentHome) return

            const allDevices = currentHome.rooms.flatMap(room => room.devices)
            const newAlerts = generateAlerts(currentHome, allDevices)

            // Only add alerts that don't already exist
            setAlerts(prevAlerts => {
                const existingAlertKeys = new Set(prevAlerts.map(a => `${a.type}-${a.deviceId || 'general'}`))
                const uniqueNewAlerts = newAlerts.filter(
                    alert => !existingAlertKeys.has(`${alert.type}-${alert.deviceId || 'general'}`)
                )
                return [...prevAlerts, ...uniqueNewAlerts]
            })
        }

        // Check immediately and then every minute
        checkAlerts()
        const interval = setInterval(checkAlerts, 60000)

        return () => clearInterval(interval)
    }, [currentHome])

    // Update energy score periodically
    useEffect(() => {
        const updateScore = () => {
            if (!currentHome) return

            const allDevices = currentHome.rooms.flatMap(room => room.devices)
            const newScore = calculateEnergyScore(allDevices, currentHome)

            setUser(prevUser => ({
                ...prevUser,
                stats: {
                    ...prevUser.stats,
                    energyScore: newScore,
                    monthlyConsumption: calculateTotalEnergyMonth(allDevices)
                }
            }))
        }

        updateScore()
        const interval = setInterval(updateScore, 30000) // Update every 30 seconds

        return () => clearInterval(interval)
    }, [currentHome])

    // Update current home when homes change
    useEffect(() => {
        if (currentHome) {
            const updatedHome = homes.find(h => h.id === currentHome.id)
            if (updatedHome) {
                setCurrentHomeState(updatedHome)
            }
        }
    }, [homes, currentHome])

    // Helper function to find device by ID
    const findDevice = (deviceId: string): { home: Home; room: Room; device: Device } | null => {
        for (const home of homes) {
            for (const room of home.rooms) {
                const device = room.devices.find(d => d.id === deviceId)
                if (device) {
                    return { home, room, device }
                }
            }
        }
        return null
    }

    // Actions
    const setCurrentHome = (homeId: string) => {
        const home = homes.find(h => h.id === homeId)
        if (home) {
            setCurrentHomeState(home)
            setUser(prev => ({
                ...prev,
                preferences: {
                    ...prev.preferences,
                    defaultHome: homeId
                }
            }))
        }
    }

    const toggleDevice = (deviceId: string) => {
        setHomes(prevHomes =>
            prevHomes.map(home => ({
                ...home,
                rooms: home.rooms.map(room => ({
                    ...room,
                    devices: room.devices.map(device =>
                        device.id === deviceId
                            ? {
                                ...device,
                                status: device.status === 'on' ? 'off' : 'on',
                                power: device.status === 'on' ? 0 : simulatePowerFluctuation(device.basePower, 'on'),
                                lastSync: new Date().toISOString()
                            }
                            : device
                    )
                }))
            }))
        )
    }

    const addDevice = (roomId: string, deviceData: Omit<Device, 'id'>) => {
        const newDevice: Device = {
            ...deviceData,
            id: `dev-${Date.now()}`
        }

        setHomes(prevHomes =>
            prevHomes.map(home => ({
                ...home,
                rooms: home.rooms.map(room =>
                    room.id === roomId
                        ? { ...room, devices: [...room.devices, newDevice] }
                        : room
                )
            }))
        )
    }

    const updateDevice = (deviceId: string, updates: Partial<Device>) => {
        setHomes(prevHomes =>
            prevHomes.map(home => ({
                ...home,
                rooms: home.rooms.map(room => ({
                    ...room,
                    devices: room.devices.map(device =>
                        device.id === deviceId
                            ? { ...device, ...updates, lastSync: new Date().toISOString() }
                            : device
                    )
                }))
            }))
        )
    }

    const deleteDevice = (deviceId: string) => {
        setHomes(prevHomes =>
            prevHomes.map(home => ({
                ...home,
                rooms: home.rooms.map(room => ({
                    ...room,
                    devices: room.devices.filter(device => device.id !== deviceId)
                }))
            }))
        )
    }

    const addRoom = (homeId: string, roomData: Omit<Room, 'id' | 'devices'>) => {
        const newRoom: Room = {
            ...roomData,
            id: `room-${Date.now()}`,
            devices: []
        }

        setHomes(prevHomes =>
            prevHomes.map(home =>
                home.id === homeId
                    ? { ...home, rooms: [...home.rooms, newRoom] }
                    : home
            )
        )
    }

    const updateRoom = (roomId: string, updates: Partial<Room>) => {
        setHomes(prevHomes =>
            prevHomes.map(home => ({
                ...home,
                rooms: home.rooms.map(room =>
                    room.id === roomId
                        ? { ...room, ...updates }
                        : room
                )
            }))
        )
    }

    const deleteRoom = (roomId: string) => {
        setHomes(prevHomes =>
            prevHomes.map(home => ({
                ...home,
                rooms: home.rooms.filter(room => room.id !== roomId)
            }))
        )
    }

    const markAlertAsRead = (alertId: string) => {
        setAlerts(prevAlerts =>
            prevAlerts.map(alert =>
                alert.id === alertId
                    ? { ...alert, isRead: true }
                    : alert
            )
        )
    }

    const dismissAlert = (alertId: string) => {
        setAlerts(prevAlerts => prevAlerts.filter(alert => alert.id !== alertId))
    }

    const toggleAutomation = (automationId: string) => {
        setAutomations(prevAutomations =>
            prevAutomations.map(automation =>
                automation.id === automationId
                    ? { ...automation, enabled: !automation.enabled }
                    : automation
            )
        )
    }

    const activateScene = (sceneId: string) => {
        const scene = scenes.find(s => s.id === sceneId)
        if (!scene) return

        // Apply device states from scene
        scene.deviceStates.forEach(({ deviceId, status }) => {
            const deviceInfo = findDevice(deviceId)
            if (deviceInfo) {
                updateDevice(deviceId, { status })
            }
        })

        // Update scene active state
        setScenes(prevScenes =>
            prevScenes.map(s => ({
                ...s,
                isActive: s.id === sceneId
            }))
        )

        // Reset active state after 2 seconds
        setTimeout(() => {
            setScenes(prevScenes =>
                prevScenes.map(s => ({
                    ...s,
                    isActive: false
                }))
            )
        }, 2000)
    }

    const updateUserPreferences = (preferences: Partial<UserPreferences>) => {
        setUser(prevUser => ({
            ...prevUser,
            preferences: {
                ...prevUser.preferences,
                ...preferences
            }
        }))
    }

    const value: EnergyContextType = {
        homes,
        currentHome,
        alerts,
        automations,
        scenes,
        user,
        setCurrentHome,
        toggleDevice,
        addDevice,
        updateDevice,
        deleteDevice,
        addRoom,
        updateRoom,
        deleteRoom,
        markAlertAsRead,
        dismissAlert,
        toggleAutomation,
        activateScene,
        updateUserPreferences
    }

    return (
        <EnergyContext.Provider value={value}>
            {children}
        </EnergyContext.Provider>
    )
}

// Custom hook to use the energy context
export function useEnergy() {
    const context = useContext(EnergyContext)
    if (context === undefined) {
        throw new Error('useEnergy must be used within an EnergyProvider')
    }
    return context
}

// Helper hooks for common queries
export function useAllDevices() {
    const { currentHome } = useEnergy()
    if (!currentHome) return []
    return currentHome.rooms.flatMap(room => room.devices)
}

export function useDevice(deviceId: string) {
    const devices = useAllDevices()
    return devices.find(d => d.id === deviceId)
}

export function useRoom(roomId: string) {
    const { currentHome } = useEnergy()
    if (!currentHome) return null
    return currentHome.rooms.find(r => r.id === roomId)
}

export function useUnreadAlerts() {
    const { alerts } = useEnergy()
    return alerts.filter(a => !a.isRead)
}
