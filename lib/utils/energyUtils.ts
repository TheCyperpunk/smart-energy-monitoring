// Utility functions for energy calculations and analysis

import { Device, Home, Alert, AlertType, AlertPriority, DeviceRankingData } from '../types'

/**
 * Calculate energy cost based on consumption and rate
 */
export function calculateCost(energyKwh: number, ratePerKwh: number): number {
    return Number((energyKwh * ratePerKwh).toFixed(2))
}

/**
 * Calculate total power consumption for a list of devices
 */
export function calculateTotalPower(devices: Device[]): number {
    return devices.reduce((sum, device) => {
        return sum + (device.status === 'on' ? device.power : 0)
    }, 0)
}

/**
 * Calculate total energy consumption for today
 */
export function calculateTotalEnergyToday(devices: Device[]): number {
    return devices.reduce((sum, device) => sum + device.consumption.today, 0)
}

/**
 * Calculate total energy consumption for the month
 */
export function calculateTotalEnergyMonth(devices: Device[]): number {
    return devices.reduce((sum, device) => sum + device.consumption.month, 0)
}

/**
 * Get count of active devices
 */
export function getActiveDeviceCount(devices: Device[]): number {
    return devices.filter(device => device.status === 'on').length
}

/**
 * Get count of online devices
 */
export function getOnlineDeviceCount(devices: Device[]): number {
    return devices.filter(device => device.isOnline).length
}

/**
 * Generate alerts based on current system state
 */
export function generateAlerts(home: Home, devices: Device[]): Alert[] {
    const alerts: Alert[] = []
    const now = new Date().toISOString()

    // Check for offline devices
    const offlineDevices = devices.filter(d => !d.isOnline)
    offlineDevices.forEach(device => {
        alerts.push({
            id: `offline-${device.id}-${Date.now()}`,
            type: 'critical',
            priority: 'high',
            title: 'Device Offline',
            message: `${device.name} is not responding to commands`,
            deviceId: device.id,
            timestamp: now,
            isRead: false,
            actionLabel: 'View Device',
            actionUrl: `/device/${device.id}`
        })
    })

    // Check for high power usage
    devices.forEach(device => {
        if (device.status === 'on' && device.power > device.basePower * 1.5) {
            alerts.push({
                id: `high-usage-${device.id}-${Date.now()}`,
                type: 'warning',
                priority: 'medium',
                title: 'High Power Usage',
                message: `${device.name} is consuming ${device.power}W (${Math.round((device.power / device.basePower - 1) * 100)}% above normal)`,
                deviceId: device.id,
                timestamp: now,
                isRead: false,
                actionLabel: 'Check Device',
                actionUrl: `/device/${device.id}`
            })
        }
    })

    // Check for devices exceeding daily limit
    devices.forEach(device => {
        if (device.limit && device.consumption.today >= device.limit.dailyEnergyLimit) {
            alerts.push({
                id: `limit-exceeded-${device.id}-${Date.now()}`,
                type: 'warning',
                priority: 'high',
                title: 'Daily Limit Exceeded',
                message: `${device.name} has exceeded its daily energy limit of ${device.limit.dailyEnergyLimit} kWh`,
                deviceId: device.id,
                timestamp: now,
                isRead: false,
                actionLabel: 'Adjust Limit',
                actionUrl: `/device/${device.id}`
            })
        }
    })

    // Check monthly budget
    const totalEnergyMonth = calculateTotalEnergyMonth(devices)
    const totalCostMonth = calculateCost(totalEnergyMonth, home.electricityRate)

    if (totalCostMonth > home.monthlyBudget) {
        alerts.push({
            id: `budget-exceeded-${Date.now()}`,
            type: 'critical',
            priority: 'high',
            title: 'Monthly Budget Exceeded',
            message: `You've exceeded your monthly budget by ${home.currency}${(totalCostMonth - home.monthlyBudget).toFixed(2)}`,
            timestamp: now,
            isRead: false,
            actionLabel: 'View Analytics',
            actionUrl: '/analytics'
        })
    } else if (totalCostMonth > home.monthlyBudget * 0.8) {
        alerts.push({
            id: `budget-warning-${Date.now()}`,
            type: 'warning',
            priority: 'medium',
            title: 'Budget Warning',
            message: `You've used ${Math.round((totalCostMonth / home.monthlyBudget) * 100)}% of your monthly budget`,
            timestamp: now,
            isRead: false,
            actionLabel: 'View Analytics',
            actionUrl: '/analytics'
        })
    }

    return alerts
}

/**
 * Generate energy saving insights
 */
export function generateInsights(devices: Device[], home: Home): string[] {
    const insights: string[] = []
    const totalEnergy = calculateTotalEnergyMonth(devices)

    // Find highest consumer
    const sortedDevices = [...devices].sort((a, b) => b.consumption.month - a.consumption.month)
    if (sortedDevices.length > 0 && totalEnergy > 0) {
        const topDevice = sortedDevices[0]
        const percentage = Math.round((topDevice.consumption.month / totalEnergy) * 100)
        insights.push(`${topDevice.name} uses ${percentage}% of your total energy`)
    }

    // Check for devices left on overnight
    const alwaysOnDevices = devices.filter(d => d.status === 'on' && d.type !== 'refrigerator')
    if (alwaysOnDevices.length > 2) {
        insights.push(`${alwaysOnDevices.length} devices are currently on. Turn off unused devices to save energy`)
    }

    // Peak usage time
    insights.push('Peak usage typically occurs between 7-9 PM')

    // Potential savings
    const highConsumers = devices.filter(d => d.consumption.month > 50)
    if (highConsumers.length > 0) {
        const potentialSavings = highConsumers.reduce((sum, d) => sum + d.consumption.month * 0.2, 0)
        const costSavings = calculateCost(potentialSavings, home.electricityRate)
        insights.push(`Optimize usage of high-consuming devices to save up to ${home.currency}${costSavings.toFixed(0)}/month`)
    }

    return insights
}

/**
 * Get device ranking by energy consumption
 */
export function getDeviceRanking(devices: Device[], electricityRate: number): DeviceRankingData[] {
    const totalEnergy = calculateTotalEnergyMonth(devices)

    return devices
        .map(device => ({
            deviceId: device.id,
            deviceName: device.name,
            type: device.type,
            power: device.power,
            usage: device.consumption.month,
            cost: calculateCost(device.consumption.month, electricityRate),
            percentage: totalEnergy > 0 ? (device.consumption.month / totalEnergy) * 100 : 0
        }))
        .sort((a, b) => b.usage - a.usage)
}

/**
 * Simulate realistic power fluctuation
 */
export function simulatePowerFluctuation(basePower: number, status: 'on' | 'off'): number {
    if (status === 'off') return 0

    // Add ±5% random fluctuation to simulate real-world variation
    const fluctuation = (Math.random() - 0.5) * 0.1 * basePower
    return Math.max(0, Math.round(basePower + fluctuation))
}

/**
 * Format relative time (e.g., "2 hours ago")
 */
export function formatRelativeTime(timestamp: string): string {
    const now = new Date()
    const past = new Date(timestamp)
    const diffMs = now.getTime() - past.getTime()
    const diffMins = Math.floor(diffMs / 60000)
    const diffHours = Math.floor(diffMs / 3600000)
    const diffDays = Math.floor(diffMs / 86400000)

    if (diffMins < 1) return 'Just now'
    if (diffMins < 60) return `${diffMins} minute${diffMins > 1 ? 's' : ''} ago`
    if (diffHours < 24) return `${diffHours} hour${diffHours > 1 ? 's' : ''} ago`
    if (diffDays < 7) return `${diffDays} day${diffDays > 1 ? 's' : ''} ago`

    return past.toLocaleDateString()
}

/**
 * Group alerts by date
 */
export function groupAlertsByDate(alerts: Alert[]): Record<string, Alert[]> {
    const groups: Record<string, Alert[]> = {
        'Today': [],
        'Yesterday': [],
        'This Week': [],
        'Older': []
    }

    const now = new Date()
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
    const yesterday = new Date(today)
    yesterday.setDate(yesterday.getDate() - 1)
    const weekAgo = new Date(today)
    weekAgo.setDate(weekAgo.getDate() - 7)

    alerts.forEach(alert => {
        const alertDate = new Date(alert.timestamp)
        const alertDay = new Date(alertDate.getFullYear(), alertDate.getMonth(), alertDate.getDate())

        if (alertDay.getTime() === today.getTime()) {
            groups['Today'].push(alert)
        } else if (alertDay.getTime() === yesterday.getTime()) {
            groups['Yesterday'].push(alert)
        } else if (alertDate >= weekAgo) {
            groups['This Week'].push(alert)
        } else {
            groups['Older'].push(alert)
        }
    })

    return groups
}

/**
 * Calculate energy score (0-100)
 */
export function calculateEnergyScore(devices: Device[], home: Home): number {
    let score = 100

    // Deduct points for budget usage
    const totalCost = calculateCost(calculateTotalEnergyMonth(devices), home.electricityRate)
    const budgetUsage = totalCost / home.monthlyBudget
    if (budgetUsage > 1) score -= 30
    else if (budgetUsage > 0.8) score -= 15

    // Deduct points for offline devices
    const offlineCount = devices.filter(d => !d.isOnline).length
    score -= offlineCount * 5

    // Deduct points for devices exceeding limits
    const exceedingLimits = devices.filter(d =>
        d.limit && d.consumption.today >= d.limit.dailyEnergyLimit
    ).length
    score -= exceedingLimits * 10

    // Bonus points for using schedules
    const scheduledDevices = devices.filter(d => d.schedule.length > 0).length
    score += Math.min(scheduledDevices * 2, 10)

    return Math.max(0, Math.min(100, score))
}
