'use client'

// Enhanced Settings Page with Home Configuration, Notifications, and Multi-Home Management

import { useState } from 'react'
import { Settings as SettingsIcon, Home as HomeIcon, Bell, Save, Plus, Trash2, Check } from 'lucide-react'
import { useEnergy } from '@/lib/context/EnergyContext'
import Navigation from '@/components/Navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Label } from '@/components/ui/label'
import ToggleSwitch from '@/components/ToggleSwitch'

export default function SettingsPage() {
  const { currentHome, homes, setCurrentHome, updateUserPreferences, user } = useEnergy()
  const [hasChanges, setHasChanges] = useState(false)

  // Local state for form values
  const [homeName, setHomeName] = useState(currentHome?.name || '')
  const [electricityRate, setElectricityRate] = useState(currentHome?.electricityRate || 8.5)
  const [monthlyBudget, setMonthlyBudget] = useState(currentHome?.monthlyBudget || 2000)
  const [currency, setCurrency] = useState(currentHome?.currency || '₹')

  // Notification preferences
  const [emailNotifications, setEmailNotifications] = useState(user.preferences.notifications.email)
  const [pushNotifications, setPushNotifications] = useState(user.preferences.notifications.push)
  const [alertThreshold, setAlertThreshold] = useState(user.preferences.alertThreshold)

  // Theme
  const [theme, setTheme] = useState<'dark' | 'light'>(user.preferences.theme === 'auto' ? 'dark' : user.preferences.theme)

  const handleSaveGeneral = () => {
    // TODO: Update home settings in Context
    setHasChanges(false)
    // Show success toast
  }

  const handleSaveNotifications = () => {
    updateUserPreferences({
      notifications: {
        email: emailNotifications,
        push: pushNotifications,
        sms: user.preferences.notifications.sms
      },
      alertThreshold
    })
    setHasChanges(false)
    // Show success toast
  }

  const handleThemeToggle = (newTheme: 'dark' | 'light') => {
    setTheme(newTheme)
    updateUserPreferences({ theme: newTheme })
    // TODO: Apply theme to document
  }

  if (!currentHome) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-white mb-2">Loading...</h1>
          <p className="text-slate-400">Setting up your settings</p>
        </div>
      </div>
    )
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
                  <SettingsIcon className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-white">Settings</h1>
                  <p className="text-sm text-slate-400">Manage your preferences</p>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Tabs defaultValue="general" className="w-full">
            <TabsList className="glass-dark border border-slate-700/30 mb-6 w-full justify-start">
              <TabsTrigger value="general" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-cyan-400">
                <HomeIcon className="w-4 h-4 mr-2" />
                General
              </TabsTrigger>
              <TabsTrigger value="notifications" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-cyan-400">
                <Bell className="w-4 h-4 mr-2" />
                Notifications
              </TabsTrigger>
              <TabsTrigger value="homes" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-cyan-400">
                <HomeIcon className="w-4 h-4 mr-2" />
                Homes
              </TabsTrigger>
            </TabsList>

            {/* General Settings */}
            <TabsContent value="general">
              <div className="space-y-6">
                {/* Home Configuration */}
                <div className="glass-dark rounded-2xl p-6 border border-slate-700/30">
                  <h2 className="text-lg font-semibold text-white mb-4">Home Configuration</h2>

                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="homeName" className="text-slate-300 mb-2 block">Home Name</Label>
                      <Input
                        id="homeName"
                        type="text"
                        value={homeName}
                        onChange={(e) => {
                          setHomeName(e.target.value)
                          setHasChanges(true)
                        }}
                        className="glass-dark border-slate-700/30"
                        placeholder="My Home"
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="currency" className="text-slate-300 mb-2 block">Currency</Label>
                        <Input
                          id="currency"
                          type="text"
                          value={currency}
                          onChange={(e) => {
                            setCurrency(e.target.value)
                            setHasChanges(true)
                          }}
                          className="glass-dark border-slate-700/30"
                          placeholder="₹"
                        />
                      </div>

                      <div>
                        <Label htmlFor="rate" className="text-slate-300 mb-2 block">Electricity Rate (per kWh)</Label>
                        <Input
                          id="rate"
                          type="number"
                          step="0.1"
                          value={electricityRate}
                          onChange={(e) => {
                            setElectricityRate(parseFloat(e.target.value))
                            setHasChanges(true)
                          }}
                          className="glass-dark border-slate-700/30"
                          placeholder="8.5"
                        />
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="budget" className="text-slate-300 mb-2 block">Monthly Budget ({currency})</Label>
                      <Input
                        id="budget"
                        type="number"
                        value={monthlyBudget}
                        onChange={(e) => {
                          setMonthlyBudget(parseFloat(e.target.value))
                          setHasChanges(true)
                        }}
                        className="glass-dark border-slate-700/30"
                        placeholder="2000"
                      />
                    </div>

                    <Button
                      onClick={handleSaveGeneral}
                      disabled={!hasChanges}
                      className="bg-gradient-to-r from-blue-500 to-cyan-400 hover:from-blue-600 hover:to-cyan-500 text-white border-0 rounded-xl px-6"
                    >
                      <Save className="w-4 h-4 mr-2" />
                      Save Changes
                    </Button>
                  </div>
                </div>

                {/* Appearance */}
                <div className="glass-dark rounded-2xl p-6 border border-slate-700/30">
                  <h2 className="text-lg font-semibold text-white mb-4">Appearance</h2>

                  <div className="space-y-4">
                    <div>
                      <Label className="text-slate-300 mb-3 block">Theme</Label>
                      <div className="flex gap-3">
                        <button
                          onClick={() => handleThemeToggle('dark')}
                          className={`flex-1 p-4 rounded-xl border-2 transition-all ${theme === 'dark'
                            ? 'border-blue-500 bg-gradient-to-br from-blue-500/20 to-cyan-400/20'
                            : 'border-slate-700/30 glass-dark hover:border-slate-600/50'
                            }`}
                        >
                          <div className="flex items-center justify-between">
                            <div className="text-left">
                              <p className="text-white font-semibold">Dark</p>
                              <p className="text-xs text-slate-400">Default theme</p>
                            </div>
                            {theme === 'dark' && <Check className="w-5 h-5 text-blue-400" />}
                          </div>
                        </button>

                        <button
                          onClick={() => handleThemeToggle('light')}
                          className={`flex-1 p-4 rounded-xl border-2 transition-all ${theme === 'light'
                            ? 'border-blue-500 bg-gradient-to-br from-blue-500/20 to-cyan-400/20'
                            : 'border-slate-700/30 glass-dark hover:border-slate-600/50'
                            }`}
                        >
                          <div className="flex items-center justify-between">
                            <div className="text-left">
                              <p className="text-white font-semibold">Light</p>
                              <p className="text-xs text-slate-400">Coming soon</p>
                            </div>
                            {theme === 'light' && <Check className="w-5 h-5 text-blue-400" />}
                          </div>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </TabsContent>

            {/* Notification Settings */}
            <TabsContent value="notifications">
              <div className="glass-dark rounded-2xl p-6 border border-slate-700/30">
                <h2 className="text-lg font-semibold text-white mb-4">Notification Preferences</h2>

                <div className="space-y-6">
                  <div className="flex items-center justify-between py-3 border-b border-slate-700/30">
                    <div>
                      <p className="text-white font-medium">Email Notifications</p>
                      <p className="text-sm text-slate-400">Receive alerts via email</p>
                    </div>
                    <ToggleSwitch
                      checked={emailNotifications}
                      onChange={(checked) => {
                        setEmailNotifications(checked)
                        setHasChanges(true)
                      }}
                    />
                  </div>

                  <div className="flex items-center justify-between py-3 border-b border-slate-700/30">
                    <div>
                      <p className="text-white font-medium">Push Notifications</p>
                      <p className="text-sm text-slate-400">Receive browser notifications</p>
                    </div>
                    <ToggleSwitch
                      checked={pushNotifications}
                      onChange={(checked) => {
                        setPushNotifications(checked)
                        setHasChanges(true)
                      }}
                    />
                  </div>

                  <div className="py-3">
                    <Label htmlFor="threshold" className="text-slate-300 mb-3 block">
                      Alert Threshold
                      <span className="text-sm text-slate-400 ml-2">({alertThreshold}%)</span>
                    </Label>
                    <input
                      id="threshold"
                      type="range"
                      min="50"
                      max="100"
                      value={alertThreshold}
                      onChange={(e) => {
                        setAlertThreshold(parseInt(e.target.value))
                        setHasChanges(true)
                      }}
                      className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-blue-500"
                    />
                    <div className="flex justify-between text-xs text-slate-400 mt-1">
                      <span>50%</span>
                      <span>75%</span>
                      <span>100%</span>
                    </div>
                    <p className="text-sm text-slate-400 mt-2">
                      Get notified when energy usage exceeds {alertThreshold}% of your budget
                    </p>
                  </div>

                  <Button
                    onClick={handleSaveNotifications}
                    disabled={!hasChanges}
                    className="bg-gradient-to-r from-blue-500 to-cyan-400 hover:from-blue-600 hover:to-cyan-500 text-white border-0 rounded-xl px-6"
                  >
                    <Save className="w-4 h-4 mr-2" />
                    Save Preferences
                  </Button>
                </div>
              </div>
            </TabsContent>

            {/* Multi-Home Management */}
            <TabsContent value="homes">
              <div className="space-y-4">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h2 className="text-lg font-semibold text-white">Your Homes</h2>
                    <p className="text-sm text-slate-400">Manage multiple properties</p>
                  </div>
                  <Button
                    className="bg-gradient-to-r from-blue-500 to-cyan-400 hover:from-blue-600 hover:to-cyan-500 text-white border-0 rounded-xl px-6"
                    onClick={() => {/* TODO: Add home modal */ }}
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Add Home
                  </Button>
                </div>

                <div className="space-y-3">
                  {homes.map((home) => (
                    <div
                      key={home.id}
                      className={`glass-dark rounded-2xl p-6 border transition-all cursor-pointer ${currentHome.id === home.id
                        ? 'border-blue-500/50 bg-gradient-to-br from-blue-500/10 to-cyan-400/10'
                        : 'border-slate-700/30 hover:border-slate-600/50'
                        }`}
                      onClick={() => setCurrentHome(home.id)}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <h3 className="text-lg font-semibold text-white">{home.name}</h3>
                            {currentHome.id === home.id && (
                              <span className="px-2 py-1 bg-blue-500/20 text-blue-300 text-xs font-medium rounded-full border border-blue-500/30">
                                Active
                              </span>
                            )}
                          </div>

                          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
                            <div>
                              <p className="text-xs text-slate-400">Rooms</p>
                              <p className="text-sm font-semibold text-white">{home.rooms.length}</p>
                            </div>
                            <div>
                              <p className="text-xs text-slate-400">Devices</p>
                              <p className="text-sm font-semibold text-white">
                                {home.rooms.reduce((sum, room) => sum + room.devices.length, 0)}
                              </p>
                            </div>
                            <div>
                              <p className="text-xs text-slate-400">Rate</p>
                              <p className="text-sm font-semibold text-white">
                                {home.currency}{home.electricityRate}/kWh
                              </p>
                            </div>
                            <div>
                              <p className="text-xs text-slate-400">Budget</p>
                              <p className="text-sm font-semibold text-white">
                                {home.currency}{home.monthlyBudget}
                              </p>
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          <Button
                            variant="ghost"
                            size="sm"
                            className="text-slate-400 hover:text-white"
                            onClick={(e) => {
                              e.stopPropagation()
                              // TODO: Edit home
                            }}
                          >
                            Edit
                          </Button>
                          {homes.length > 1 && (
                            <Button
                              variant="ghost"
                              size="sm"
                              className="text-red-400 hover:text-red-300"
                              onClick={(e) => {
                                e.stopPropagation()
                                // TODO: Delete home
                              }}
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </main>
      </div>

      <Navigation />
    </div>
  )
}
