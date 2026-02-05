'use client'

// Enhanced Automation Page - Modern Redesign

import { useState } from 'react'
import { Zap, Plus, Edit2, Trash2, Clock, Power, Sparkles } from 'lucide-react'
import { useEnergy, useAllDevices } from '@/lib/context/EnergyContext'
import { Automation, TriggerType, ActionType } from '@/lib/types'
import Navigation from '@/components/Navigation'
import SceneButton from '@/components/SceneButton'
import ToggleSwitch from '@/components/ToggleSwitch'
import { Button } from '@/components/ui/button'

export default function AutomationPage() {
  const { automations, scenes, toggleAutomation, activateScene } = useEnergy()
  const allDevices = useAllDevices()
  const [filterEnabled, setFilterEnabled] = useState<'all' | 'enabled' | 'disabled'>('all')

  // Filter automations
  const filteredAutomations = automations.filter(automation => {
    if (filterEnabled === 'all') return true
    if (filterEnabled === 'enabled') return automation.enabled
    if (filterEnabled === 'disabled') return !automation.enabled
    return true
  })

  const getTriggerIcon = (type: TriggerType) => {
    switch (type) {
      case 'time': return Clock
      case 'device-state': return Power
      case 'energy-threshold': return Sparkles
      default: return Zap
    }
  }

  const getTriggerDescription = (automation: Automation) => {
    const trigger = automation.trigger
    if (!trigger) return 'No trigger'

    switch (trigger.type) {
      case 'time':
        return `At ${trigger.value || 'scheduled time'}`
      case 'device-state':
        const device = allDevices.find(d => d.id === trigger.deviceId)
        return `When ${device?.name || 'device'} changes state`
      case 'energy-threshold':
        return `When energy exceeds ${trigger.value}`
      default:
        return 'Custom trigger'
    }
  }

  const getActionDescription = (automation: Automation) => {
    const action = automation.actions[0] // Simplified: show first action
    if (!action) return 'No action'

    switch (action.type) {
      case 'turn-on':
      case 'turn-off':
        const device = allDevices.find(d => d.id === action.deviceId)
        return `Turn ${action.type === 'turn-on' ? 'on' : 'off'} ${device?.name || 'device'}`
      case 'activate-scene':
        const scene = scenes.find(s => s.id === action.sceneId)
        return `Activate ${scene?.name || 'scene'}`
      case 'send-notification':
        return `Send notification`
      default:
        return 'Custom action'
    }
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
                  <Zap className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-white">Automation</h1>
                  <p className="text-sm text-slate-400">Smart rules and scenes</p>
                </div>
              </div>
              <Button
                className="bg-gradient-to-r from-blue-500 to-cyan-400 hover:from-blue-600 hover:to-cyan-500 text-white border-0 rounded-xl px-6"
                onClick={() => {/* TODO: Create automation modal */ }}
              >
                <Plus className="w-4 h-4 mr-2" />
                Create Automation
              </Button>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Quick Scenes */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-2xl font-bold text-white">Quick Scenes</h2>
                <p className="text-slate-400 text-sm mt-1">One-tap automation presets</p>
              </div>
              <Button
                variant="outline"
                size="sm"
                className="border-slate-700/30 hover:bg-blue-500/10 hover:border-blue-500/30 transition-all"
                onClick={() => {/* TODO: Create scene modal */ }}
              >
                <Plus className="w-4 h-4 mr-2" />
                New Scene
              </Button>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {scenes.map((scene) => (
                <SceneButton
                  key={scene.id}
                  scene={scene}
                  onActivate={() => activateScene(scene.id)}
                />
              ))}
            </div>
          </div>

          {/* Automations */}
          <div>
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold text-white">Automations</h2>
                <p className="text-slate-400 text-sm mt-1">
                  {automations.filter(a => a.enabled).length} of {automations.length} active
                </p>
              </div>

              {/* Enhanced Filter Buttons */}
              <div className="flex gap-2">
                {(['all', 'enabled', 'disabled'] as const).map((filter) => (
                  <button
                    key={filter}
                    onClick={() => setFilterEnabled(filter)}
                    className={`px-6 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 ${filterEnabled === filter
                      ? 'bg-gradient-to-r from-blue-500 to-cyan-400 text-white shadow-lg shadow-blue-500/30 scale-105'
                      : 'bg-slate-800/50 text-slate-300 hover:text-white border border-slate-700/50 hover:border-blue-500/30 hover:bg-slate-800/70'
                      }`}
                  >
                    {filter.charAt(0).toUpperCase() + filter.slice(1)}
                  </button>
                ))}
              </div>
            </div>

            {filteredAutomations.length > 0 ? (
              <div className="space-y-4">
                {filteredAutomations.map((automation, index) => {
                  const TriggerIcon = getTriggerIcon(automation.trigger?.type)

                  return (
                    <div
                      key={automation.id}
                      className={`glass-dark rounded-2xl p-6 border transition-all duration-300 hover:scale-[1.01] animate-fade-in ${automation.enabled
                        ? 'border-slate-700/30 hover:border-blue-500/30 hover:shadow-lg hover:shadow-blue-500/10'
                        : 'border-slate-700/20 opacity-60'
                        }`}
                      style={{ animationDelay: `${index * 50}ms` }}
                    >
                      <div className="flex items-start gap-4">
                        {/* Icon */}
                        <div className={`p-3 rounded-xl transition-all duration-300 ${automation.enabled
                          ? 'bg-gradient-to-br from-blue-500/20 to-cyan-400/20'
                          : 'bg-slate-800/50'
                          }`}>
                          <TriggerIcon className={`w-6 h-6 ${automation.enabled ? 'text-blue-400' : 'text-slate-500'
                            }`} />
                        </div>

                        {/* Content */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between mb-4">
                            <div>
                              <h3 className="text-lg font-semibold text-white mb-1">
                                {automation.name}
                              </h3>
                            </div>
                            <ToggleSwitch
                              checked={automation.enabled}
                              onChange={() => toggleAutomation(automation.id)}
                              size="sm"
                            />
                          </div>

                          {/* Trigger & Action - Enhanced Layout */}
                          <div className="flex flex-col md:flex-row gap-3 mt-4">
                            <div className="flex-1 p-4 bg-slate-800/40 rounded-xl border border-slate-700/40 hover:border-blue-500/30 transition-all">
                              <p className="text-xs text-slate-400 font-semibold mb-2">WHEN</p>
                              <p className="text-sm text-white font-medium">
                                {getTriggerDescription(automation)}
                              </p>
                            </div>
                            <div className="hidden md:flex items-center justify-center">
                              <div className="w-10 h-10 rounded-full bg-gradient-to-r from-blue-500/20 to-cyan-400/20 border border-blue-500/30 flex items-center justify-center">
                                <span className="text-blue-400 font-bold">→</span>
                              </div>
                            </div>
                            <div className="flex-1 p-4 bg-slate-800/40 rounded-xl border border-slate-700/40 hover:border-cyan-500/30 transition-all">
                              <p className="text-xs text-slate-400 font-semibold mb-2">THEN</p>
                              <p className="text-sm text-white font-medium">
                                {getActionDescription(automation)}
                              </p>
                            </div>
                          </div>

                          {/* Actions */}
                          <div className="flex items-center gap-2 mt-4">
                            <Button
                              variant="ghost"
                              size="sm"
                              className="text-slate-400 hover:text-white hover:bg-slate-800/50"
                              onClick={() => {/* TODO: Edit automation */ }}
                            >
                              <Edit2 className="w-4 h-4 mr-2" />
                              Edit
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              className="text-red-400 hover:text-red-300 hover:bg-red-500/10"
                              onClick={() => {/* TODO: Delete automation */ }}
                            >
                              <Trash2 className="w-4 h-4 mr-2" />
                              Delete
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            ) : (
              <div className="glass-dark rounded-2xl p-12 border border-slate-700/30 text-center">
                <div className="flex flex-col items-center gap-4">
                  <div className="p-4 bg-gradient-to-br from-blue-500/20 to-cyan-400/20 rounded-full">
                    <Zap className="w-12 h-12 text-blue-400" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-white mb-2">
                      {filterEnabled === 'all' ? 'No Automations Yet' : `No ${filterEnabled} Automations`}
                    </h3>
                    <p className="text-slate-400 mb-4">
                      Create your first automation to save energy automatically
                    </p>
                    <Button
                      className="bg-gradient-to-r from-blue-500 to-cyan-400 hover:from-blue-600 hover:to-cyan-500 text-white border-0 rounded-xl px-6"
                      onClick={() => {/* TODO: Create automation modal */ }}
                    >
                      <Plus className="w-4 h-4 mr-2" />
                      Create Automation
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Tips */}
          <div className="mt-8 glass-dark rounded-2xl p-6 border border-blue-500/20 bg-gradient-to-br from-blue-500/5 to-cyan-400/5">
            <h3 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-blue-400" />
              Automation Tips
            </h3>
            <ul className="space-y-2 text-sm text-slate-300">
              <li className="flex items-start gap-2">
                <span className="text-blue-400 mt-0.5">•</span>
                <span>Use time-based triggers to automatically turn off devices at night</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-400 mt-0.5">•</span>
                <span>Create scenes for common scenarios like "Movie Time" or "Sleep Mode"</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-400 mt-0.5">•</span>
                <span>Set up high usage alerts to get notified when energy consumption spikes</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-400 mt-0.5">•</span>
                <span>Combine multiple triggers and actions for complex automation workflows</span>
              </li>
            </ul>
          </div>
        </main>
      </div>

      <Navigation />
    </div>
  )
}
