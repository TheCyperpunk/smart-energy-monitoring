// Comprehensive mock data for Smart Energy Monitoring System

import { Home, Device, Alert, Automation, Scene, User, ConsumptionHistory } from '../types'

// Generate hourly consumption history for the last 7 days
function generateConsumptionHistory(basePower: number, days: number = 7): ConsumptionHistory[] {
    const history: ConsumptionHistory[] = []
    const now = new Date()
    const hoursToGenerate = days * 24

    for (let i = hoursToGenerate; i >= 0; i--) {
        const timestamp = new Date(now.getTime() - i * 60 * 60 * 1000)
        const hour = timestamp.getHours()

        // Simulate usage patterns (higher during day, lower at night)
        let multiplier = 0.3 // Base night usage
        if (hour >= 6 && hour < 9) multiplier = 0.8 // Morning peak
        else if (hour >= 9 && hour < 17) multiplier = 0.6 // Day usage
        else if (hour >= 17 && hour < 22) multiplier = 1.0 // Evening peak

        const power = basePower * multiplier * (0.9 + Math.random() * 0.2) // Add variation
        const energy = power / 1000 // Convert to kWh
        const cost = energy * 8.5 // ₹8.5 per kWh

        history.push({
            timestamp: timestamp.toISOString(),
            power: Math.round(power),
            energy: Number(energy.toFixed(3)),
            cost: Number(cost.toFixed(2))
        })
    }

    return history
}

// Calculate total consumption from history
function calculateTotalFromHistory(history: ConsumptionHistory[], hours: number): number {
    const recent = history.slice(-hours)
    return Number(recent.reduce((sum, h) => sum + h.energy, 0).toFixed(2))
}

// Mock Devices
const livingRoomDevices: Device[] = [
    {
        id: 'dev-lr-1',
        name: 'Ceiling Fan',
        type: 'fan',
        basePower: 65,
        power: 62,
        status: 'on',
        isOnline: true,
        isFavorite: true,
        lastSync: new Date().toISOString(),
        roomId: 'room-living',
        smartSwitchId: 'SW-001',
        firmwareVersion: 'v2.1.0',
        schedule: [
            {
                id: 'sch-1',
                enabled: true,
                time: '06:00',
                days: [1, 2, 3, 4, 5], // Weekdays
                action: 'on'
            },
            {
                id: 'sch-2',
                enabled: true,
                time: '23:00',
                days: [0, 1, 2, 3, 4, 5, 6], // All days
                action: 'off'
            }
        ],
        limit: {
            dailyEnergyLimit: 2.0,
            autoShutoff: true,
            warningThreshold: 80
        },
        consumption: {
            today: 0,
            month: 0,
            history: generateConsumptionHistory(65)
        }
    },
    {
        id: 'dev-lr-2',
        name: 'AC Unit',
        type: 'ac',
        basePower: 1200,
        power: 1185,
        status: 'on',
        isOnline: true,
        isFavorite: true,
        lastSync: new Date().toISOString(),
        roomId: 'room-living',
        smartSwitchId: 'SW-002',
        firmwareVersion: 'v1.8.2',
        schedule: [],
        limit: {
            dailyEnergyLimit: 15.0,
            autoShutoff: false,
            warningThreshold: 90
        },
        consumption: {
            today: 0,
            month: 0,
            history: generateConsumptionHistory(1200)
        }
    },
    {
        id: 'dev-lr-3',
        name: 'LED TV 55"',
        type: 'tv',
        basePower: 120,
        power: 0,
        status: 'off',
        isOnline: true,
        isFavorite: false,
        lastSync: new Date().toISOString(),
        roomId: 'room-living',
        smartSwitchId: 'SW-003',
        firmwareVersion: 'v3.0.1',
        schedule: [],
        consumption: {
            today: 0,
            month: 0,
            history: generateConsumptionHistory(120)
        }
    },
    {
        id: 'dev-lr-4',
        name: 'Living Room Lights',
        type: 'light',
        basePower: 45,
        power: 43,
        status: 'on',
        isOnline: true,
        isFavorite: false,
        lastSync: new Date().toISOString(),
        roomId: 'room-living',
        smartSwitchId: 'SW-004',
        firmwareVersion: 'v2.0.0',
        schedule: [
            {
                id: 'sch-3',
                enabled: true,
                time: '18:00',
                days: [0, 1, 2, 3, 4, 5, 6],
                action: 'on'
            },
            {
                id: 'sch-4',
                enabled: true,
                time: '23:30',
                days: [0, 1, 2, 3, 4, 5, 6],
                action: 'off'
            }
        ],
        consumption: {
            today: 0,
            month: 0,
            history: generateConsumptionHistory(45)
        }
    }
]

const bedroomDevices: Device[] = [
    {
        id: 'dev-br-1',
        name: 'Bedroom Fan',
        type: 'fan',
        basePower: 60,
        power: 58,
        status: 'on',
        isOnline: true,
        isFavorite: true,
        lastSync: new Date().toISOString(),
        roomId: 'room-bedroom',
        smartSwitchId: 'SW-005',
        firmwareVersion: 'v2.1.0',
        schedule: [],
        consumption: {
            today: 0,
            month: 0,
            history: generateConsumptionHistory(60)
        }
    },
    {
        id: 'dev-br-2',
        name: 'Bedroom AC',
        type: 'ac',
        basePower: 1100,
        power: 0,
        status: 'off',
        isOnline: true,
        isFavorite: false,
        lastSync: new Date().toISOString(),
        roomId: 'room-bedroom',
        smartSwitchId: 'SW-006',
        firmwareVersion: 'v1.8.2',
        schedule: [
            {
                id: 'sch-5',
                enabled: true,
                time: '22:00',
                days: [0, 1, 2, 3, 4, 5, 6],
                action: 'on'
            },
            {
                id: 'sch-6',
                enabled: true,
                time: '06:00',
                days: [0, 1, 2, 3, 4, 5, 6],
                action: 'off'
            }
        ],
        consumption: {
            today: 0,
            month: 0,
            history: generateConsumptionHistory(1100)
        }
    },
    {
        id: 'dev-br-3',
        name: 'Bedside Lamp',
        type: 'light',
        basePower: 15,
        power: 14,
        status: 'on',
        isOnline: true,
        isFavorite: false,
        lastSync: new Date().toISOString(),
        roomId: 'room-bedroom',
        smartSwitchId: 'SW-007',
        firmwareVersion: 'v2.0.0',
        schedule: [],
        consumption: {
            today: 0,
            month: 0,
            history: generateConsumptionHistory(15)
        }
    }
]

const kitchenDevices: Device[] = [
    {
        id: 'dev-kt-1',
        name: 'Refrigerator',
        type: 'refrigerator',
        basePower: 150,
        power: 148,
        status: 'on',
        isOnline: true,
        isFavorite: false,
        lastSync: new Date().toISOString(),
        roomId: 'room-kitchen',
        smartSwitchId: 'SW-008',
        firmwareVersion: 'v1.5.0',
        schedule: [],
        consumption: {
            today: 0,
            month: 0,
            history: generateConsumptionHistory(150)
        }
    },
    {
        id: 'dev-kt-2',
        name: 'Microwave',
        type: 'microwave',
        basePower: 1000,
        power: 0,
        status: 'off',
        isOnline: true,
        isFavorite: false,
        lastSync: new Date().toISOString(),
        roomId: 'room-kitchen',
        smartSwitchId: 'SW-009',
        firmwareVersion: 'v1.2.0',
        schedule: [],
        consumption: {
            today: 0,
            month: 0,
            history: generateConsumptionHistory(1000)
        }
    },
    {
        id: 'dev-kt-3',
        name: 'Kitchen Lights',
        type: 'light',
        basePower: 40,
        power: 0,
        status: 'off',
        isOnline: true,
        isFavorite: false,
        lastSync: new Date().toISOString(),
        roomId: 'room-kitchen',
        smartSwitchId: 'SW-010',
        firmwareVersion: 'v2.0.0',
        schedule: [],
        consumption: {
            today: 0,
            month: 0,
            history: generateConsumptionHistory(40)
        }
    }
]

const bathroomDevices: Device[] = [
    {
        id: 'dev-bt-1',
        name: 'Water Heater',
        type: 'heater',
        basePower: 2000,
        power: 0,
        status: 'off',
        isOnline: true,
        isFavorite: false,
        lastSync: new Date().toISOString(),
        roomId: 'room-bathroom',
        smartSwitchId: 'SW-011',
        firmwareVersion: 'v1.0.0',
        schedule: [
            {
                id: 'sch-7',
                enabled: true,
                time: '06:00',
                days: [1, 2, 3, 4, 5],
                action: 'on'
            },
            {
                id: 'sch-8',
                enabled: true,
                time: '07:00',
                days: [1, 2, 3, 4, 5],
                action: 'off'
            }
        ],
        consumption: {
            today: 0,
            month: 0,
            history: generateConsumptionHistory(2000)
        }
    },
    {
        id: 'dev-bt-2',
        name: 'Bathroom Lights',
        type: 'light',
        basePower: 30,
        power: 0,
        status: 'off',
        isOnline: true,
        isFavorite: false,
        lastSync: new Date().toISOString(),
        roomId: 'room-bathroom',
        smartSwitchId: 'SW-012',
        firmwareVersion: 'v2.0.0',
        schedule: [],
        consumption: {
            today: 0,
            month: 0,
            history: generateConsumptionHistory(30)
        }
    }
]

// Calculate consumption totals from history
const allDevices = [...livingRoomDevices, ...bedroomDevices, ...kitchenDevices, ...bathroomDevices]
allDevices.forEach(device => {
    device.consumption.today = calculateTotalFromHistory(device.consumption.history, 24)
    device.consumption.month = calculateTotalFromHistory(device.consumption.history, 24 * 30)
})

// Mock Homes
export const mockHomes: Home[] = [
    {
        id: 'home-1',
        name: 'My Home',
        electricityRate: 8.5,
        monthlyBudget: 2000,
        currency: '₹',
        rooms: [
            {
                id: 'room-living',
                name: 'Living Room',
                homeId: 'home-1',
                devices: livingRoomDevices
            },
            {
                id: 'room-bedroom',
                name: 'Bedroom',
                homeId: 'home-1',
                devices: bedroomDevices
            },
            {
                id: 'room-kitchen',
                name: 'Kitchen',
                homeId: 'home-1',
                devices: kitchenDevices
            },
            {
                id: 'room-bathroom',
                name: 'Bathroom',
                homeId: 'home-1',
                devices: bathroomDevices
            }
        ]
    }
]

// Mock Scenes
export const mockScenes: Scene[] = [
    {
        id: 'scene-sleep',
        name: 'Sleep Mode',
        icon: '🌙',
        description: 'Turn off all lights and AC, keep fans on',
        isActive: false,
        deviceStates: [
            { deviceId: 'dev-lr-3', status: 'off' },
            { deviceId: 'dev-lr-4', status: 'off' },
            { deviceId: 'dev-br-3', status: 'off' },
            { deviceId: 'dev-kt-3', status: 'off' },
            { deviceId: 'dev-bt-2', status: 'off' },
            { deviceId: 'dev-lr-2', status: 'off' },
            { deviceId: 'dev-br-2', status: 'on' }
        ]
    },
    {
        id: 'scene-away',
        name: 'Away Mode',
        icon: '🏃',
        description: 'Turn off all devices except refrigerator',
        isActive: false,
        deviceStates: allDevices
            .filter(d => d.type !== 'refrigerator')
            .map(d => ({ deviceId: d.id, status: 'off' as const }))
    },
    {
        id: 'scene-movie',
        name: 'Movie Time',
        icon: '🎬',
        description: 'Turn on TV and AC, dim lights',
        isActive: false,
        deviceStates: [
            { deviceId: 'dev-lr-3', status: 'on' },
            { deviceId: 'dev-lr-2', status: 'on' },
            { deviceId: 'dev-lr-4', status: 'on' }
        ]
    },
    {
        id: 'scene-office',
        name: 'Office Mode',
        icon: '💼',
        description: 'Optimal settings for working from home',
        isActive: false,
        deviceStates: [
            { deviceId: 'dev-lr-1', status: 'on' },
            { deviceId: 'dev-lr-4', status: 'on' },
            { deviceId: 'dev-lr-2', status: 'off' }
        ]
    }
]

// Mock Automations
export const mockAutomations: Automation[] = [
    {
        id: 'auto-1',
        name: 'Evening Mode',
        enabled: true,
        trigger: {
            type: 'time',
            value: '18:00'
        },
        conditions: [
            {
                type: 'day-of-week',
                value: '1,2,3,4,5' // Weekdays
            }
        ],
        actions: [
            {
                type: 'turn-on',
                deviceId: 'dev-lr-4'
            },
            {
                type: 'turn-on',
                deviceId: 'dev-kt-3'
            }
        ],
        lastExecuted: new Date(Date.now() - 86400000).toISOString()
    },
    {
        id: 'auto-2',
        name: 'Night Shutdown',
        enabled: true,
        trigger: {
            type: 'time',
            value: '23:30'
        },
        conditions: [],
        actions: [
            {
                type: 'activate-scene',
                sceneId: 'scene-sleep'
            }
        ],
        lastExecuted: new Date(Date.now() - 3600000).toISOString()
    },
    {
        id: 'auto-3',
        name: 'High Usage Alert',
        enabled: true,
        trigger: {
            type: 'energy-threshold',
            value: 3000 // watts
        },
        conditions: [],
        actions: [
            {
                type: 'send-notification',
                value: 'High power usage detected'
            }
        ]
    }
]

// Mock User
export const mockUser: User = {
    id: 'user-1',
    name: 'Sangeeth Karunakaran',
    email: 'sangeeth@example.com',
    avatar: undefined,
    role: 'admin',
    preferences: {
        theme: 'dark',
        language: 'en',
        defaultHome: 'home-1',
        defaultView: 'dashboard',
        notifications: {
            enabled: true,
            highUsage: true,
            deviceOffline: true,
            budgetAlerts: true,
            energyTips: true,
            quietHoursStart: '22:00',
            quietHoursEnd: '07:00'
        }
    },
    achievements: [
        {
            id: 'ach-1',
            name: 'Energy Saver',
            description: 'Saved 100 kWh in a month',
            icon: '🌟',
            unlockedAt: new Date(Date.now() - 604800000).toISOString(),
            progress: 100,
            target: 100
        },
        {
            id: 'ach-2',
            name: 'Automation Master',
            description: 'Created 5 automations',
            icon: '⚙️',
            unlockedAt: new Date(Date.now() - 1209600000).toISOString(),
            progress: 100,
            target: 100
        },
        {
            id: 'ach-3',
            name: 'Budget Keeper',
            description: 'Stayed within budget for 3 months',
            icon: '💰',
            progress: 66,
            target: 100
        }
    ],
    stats: {
        totalSavings: 450,
        monthlyConsumption: 245,
        energyScore: 85
    }
}

// Mock Alerts (will be generated dynamically)
export const mockAlerts: Alert[] = []
