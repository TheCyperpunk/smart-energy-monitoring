// Core Type Definitions for Smart Energy Monitoring System

export type DeviceType = 'fan' | 'ac' | 'light' | 'tv' | 'refrigerator' | 'washing-machine' | 'microwave' | 'heater' | 'other'

export type DeviceStatus = 'on' | 'off'

export type AlertType = 'critical' | 'warning' | 'info' | 'success'

export type AlertPriority = 'high' | 'medium' | 'low'

export type TriggerType = 'time' | 'device-state' | 'energy-threshold' | 'location'

export type ConditionType = 'time-of-day' | 'day-of-week' | 'device-status' | 'budget-remaining'

export type ActionType = 'turn-on' | 'turn-off' | 'send-notification' | 'activate-scene' | 'adjust-limit'

export interface ConsumptionHistory {
  timestamp: string
  power: number // watts
  energy: number // kWh
  cost: number // currency
}

export interface Schedule {
  id: string
  enabled: boolean
  time: string // HH:mm format
  days: number[] // 0-6 (Sunday-Saturday)
  action: 'on' | 'off'
}

export interface DeviceLimit {
  dailyEnergyLimit: number // kWh
  autoShutoff: boolean
  warningThreshold: number // percentage
}

export interface Device {
  id: string
  name: string
  type: DeviceType
  basePower: number // rated power in watts
  power: number // current power consumption in watts
  status: DeviceStatus
  isOnline: boolean
  isFavorite: boolean
  lastSync: string // ISO timestamp
  roomId: string
  smartSwitchId?: string
  firmwareVersion?: string
  schedule: Schedule[]
  limit?: DeviceLimit
  consumption: {
    today: number // kWh
    month: number // kWh
    history: ConsumptionHistory[]
  }
}

export interface Room {
  id: string
  name: string
  homeId: string
  devices: Device[]
}

export interface Home {
  id: string
  name: string
  electricityRate: number // per kWh
  monthlyBudget: number
  currency: string
  rooms: Room[]
}

export interface Alert {
  id: string
  type: AlertType
  priority: AlertPriority
  title: string
  message: string
  deviceId?: string
  timestamp: string
  isRead: boolean
  actionLabel?: string
  actionUrl?: string
}

export interface Trigger {
  type: TriggerType
  value: string | number
  deviceId?: string
}

export interface Condition {
  type: ConditionType
  value: string | number
}

export interface Action {
  type: ActionType
  deviceId?: string
  sceneId?: string
  value?: string | number
}

export interface Automation {
  id: string
  name: string
  enabled: boolean
  trigger: Trigger
  conditions: Condition[]
  actions: Action[]
  lastExecuted?: string
}

export interface Scene {
  id: string
  name: string
  icon: string
  description: string
  isActive: boolean
  deviceStates: {
    deviceId: string
    status: DeviceStatus
  }[]
}

export interface UserPreferences {
  theme: 'light' | 'dark' | 'auto'
  language: string
  defaultHome: string
  defaultView: string
  notifications: {
    enabled: boolean
    highUsage: boolean
    deviceOffline: boolean
    budgetAlerts: boolean
    energyTips: boolean
    quietHoursStart?: string
    quietHoursEnd?: string
  }
}

export interface User {
  id: string
  name: string
  email: string
  avatar?: string
  role: 'admin' | 'user' | 'guest'
  preferences: UserPreferences
  achievements: Achievement[]
  stats: {
    totalSavings: number
    monthlyConsumption: number
    energyScore: number
  }
}

export interface Achievement {
  id: string
  name: string
  description: string
  icon: string
  unlockedAt?: string
  progress: number
  target: number
}

export interface EnergyContextType {
  homes: Home[]
  currentHome: Home | null
  alerts: Alert[]
  automations: Automation[]
  scenes: Scene[]
  user: User
  
  // Actions
  setCurrentHome: (homeId: string) => void
  toggleDevice: (deviceId: string) => void
  addDevice: (roomId: string, device: Omit<Device, 'id'>) => void
  updateDevice: (deviceId: string, updates: Partial<Device>) => void
  deleteDevice: (deviceId: string) => void
  addRoom: (homeId: string, room: Omit<Room, 'id' | 'devices'>) => void
  updateRoom: (roomId: string, updates: Partial<Room>) => void
  deleteRoom: (roomId: string) => void
  markAlertAsRead: (alertId: string) => void
  dismissAlert: (alertId: string) => void
  toggleAutomation: (automationId: string) => void
  activateScene: (sceneId: string) => void
  updateUserPreferences: (preferences: Partial<UserPreferences>) => void
}

export interface ChartDataPoint {
  time: string
  power: number
  cost?: number
  energy?: number
}

export interface DeviceRankingData {
  deviceId: string
  deviceName: string
  type: DeviceType
  power: number
  usage: number
  cost: number
  percentage: number
}
