'use client'

import { useState } from 'react'
import { Home, BarChart3, Zap, Settings, User, Menu, X, Bell, HardDrive } from 'lucide-react'
import { useUnreadAlerts } from '@/lib/context/EnergyContext'

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const unreadAlerts = useUnreadAlerts()

  const navItems = [
    { icon: Home, label: 'Dashboard', href: '/' },
    { icon: BarChart3, label: 'Analytics', href: '/analytics' },
    { icon: Zap, label: 'Automation', href: '/automation' },
    { icon: Bell, label: 'Alerts', href: '/alerts', badge: unreadAlerts.length },
    { icon: HardDrive, label: 'Devices', href: '/devices' },
    { icon: Settings, label: 'Settings', href: '/settings' },
    { icon: User, label: 'Profile', href: '/profile' },
  ]

  return (
    <>
      {/* Mobile Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 md:hidden glass-dark border-t border-slate-700/30 backdrop-blur-xl z-50">
        <div className="flex items-center justify-between px-4 py-3">
          {navItems.slice(0, 4).map((item) => {
            const Icon = item.icon
            return (
              <a
                key={item.label}
                href={item.href}
                className="flex flex-col items-center gap-1 px-3 py-2 rounded-xl transition-all duration-200 text-slate-300 hover:text-white hover:bg-slate-800/50"
              >
                <Icon className="w-5 h-5" />
                <span className="text-xs">{item.label}</span>
              </a>
            )
          })}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="flex flex-col items-center gap-1 px-3 py-2 rounded-xl transition-all duration-200 text-slate-300 hover:text-white hover:bg-slate-800/50"
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            <span className="text-xs">Menu</span>
          </button>
        </div>
      </nav>

      {/* Desktop Sidebar */}
      <div className="hidden md:flex fixed left-0 top-0 bottom-0 w-64 glass-dark border-r border-slate-700/30 backdrop-blur-xl z-50 flex-col py-8 px-4">
        <div className="mb-12 px-2">
          <h1 className="text-xl font-bold text-white">Energy System</h1>
        </div>

        <nav className="flex-1 space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon
            return (
              <a
                key={item.label}
                href={item.href}
                className="flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 text-slate-300 hover:text-white hover:bg-gradient-to-r hover:from-blue-500/10 hover:to-cyan-400/10 hover:border hover:border-blue-500/30 group relative"
              >
                <Icon className="w-5 h-5 group-hover:text-blue-400 transition-colors" />
                <span className="font-medium">{item.label}</span>
                {item.badge && item.badge > 0 && (
                  <span className="ml-auto w-5 h-5 bg-red-500 rounded-full text-xs text-white flex items-center justify-center font-semibold">
                    {item.badge}
                  </span>
                )}
              </a>
            )
          })}
        </nav>

        {/* Bottom Section */}
        <div className="border-t border-slate-700/30 pt-4">
          <div className="p-3 bg-gradient-to-r from-blue-500/10 to-cyan-400/10 rounded-xl border border-blue-500/20">
            <p className="text-xs text-slate-400 mb-2">Total Savings</p>
            <p className="text-lg font-bold text-white">₹2,450</p>
            <p className="text-xs text-slate-400 mt-1">This month</p>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <div className="fixed inset-0 md:hidden z-40">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setIsOpen(false)} />
          <div className="absolute bottom-24 left-0 right-0 glass-dark border border-slate-700/30 m-4 rounded-2xl p-4 shadow-xl">
            {navItems.map((item) => {
              const Icon = item.icon
              return (
                <a
                  key={item.label}
                  href={item.href}
                  className="flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 text-slate-300 hover:text-white hover:bg-gradient-to-r hover:from-blue-500/10 hover:to-cyan-400/10"
                  onClick={() => setIsOpen(false)}
                >
                  <Icon className="w-5 h-5" />
                  <span className="font-medium">{item.label}</span>
                </a>
              )
            })}
          </div>
        </div>
      )}
    </>
  )
}
