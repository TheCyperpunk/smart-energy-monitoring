'use client'

// Enhanced Profile Page with User Info, Achievements, and Statistics

import { useState } from 'react'
import { User as UserIcon, Award, TrendingUp, Zap, Target, Calendar, Star, Trophy } from 'lucide-react'
import { useEnergy } from '@/lib/context/EnergyContext'
import Navigation from '@/components/Navigation'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

export default function ProfilePage() {
  const { user, currentHome } = useEnergy()

  // Mock energy score history
  const scoreHistory = [
    { date: 'Jan', score: 65 },
    { date: 'Feb', score: 72 },
    { date: 'Mar', score: 78 },
    { date: 'Apr', score: 75 },
    { date: 'May', score: 82 },
    { date: 'Jun', score: user.stats.energyScore }
  ]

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
            <div className="flex items-center gap-3">
              <div className="p-2 bg-gradient-to-r from-blue-500 to-cyan-400 rounded-xl">
                <UserIcon className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white">Profile</h1>
                <p className="text-sm text-slate-400">Your energy journey</p>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* User Info Card */}
          <div className="glass-dark rounded-2xl p-6 border border-slate-700/30 mb-8">
            <div className="flex items-start gap-6">
              {/* Avatar */}
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center text-3xl font-bold text-white">
                {user.name.charAt(0).toUpperCase()}
              </div>

              {/* Info */}
              <div className="flex-1">
                <h2 className="text-2xl font-bold text-white mb-1">{user.name}</h2>
                <p className="text-slate-400 mb-4">{user.email}</p>

                <div className="flex items-center gap-4">
                  <div className="px-3 py-1 bg-blue-500/20 text-blue-300 rounded-full text-sm font-medium border border-blue-500/30">
                    {user.role.charAt(0).toUpperCase() + user.role.slice(1)}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-slate-400">
                    <Calendar className="w-4 h-4" />
                    <span>Member since Jan 2024</span>
                  </div>
                </div>
              </div>

              {/* Energy Score */}
              <div className="text-center">
                <div className="w-32 h-32 rounded-full bg-gradient-to-br from-green-500/20 to-emerald-500/20 border-4 border-green-500/30 flex flex-col items-center justify-center">
                  <p className="text-3xl font-bold text-green-400">{user.stats.energyScore}</p>
                  <p className="text-xs text-slate-400">Energy Score</p>
                </div>
              </div>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            <div className="glass-dark rounded-2xl p-6 border border-slate-700/30">
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 bg-green-500/20 rounded-lg">
                  <TrendingUp className="w-5 h-5 text-green-400" />
                </div>
                <p className="text-slate-400 text-sm">Total Savings</p>
              </div>
              <p className="text-3xl font-bold text-white">₹{user.stats.totalSavings}</p>
              <p className="text-xs text-green-400 mt-1">↑ 12% from last month</p>
            </div>

            <div className="glass-dark rounded-2xl p-6 border border-slate-700/30">
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 bg-blue-500/20 rounded-lg">
                  <Zap className="w-5 h-5 text-blue-400" />
                </div>
                <p className="text-slate-400 text-sm">Monthly Consumption</p>
              </div>
              <p className="text-3xl font-bold text-white">{user.stats.monthlyConsumption} kWh</p>
              <p className="text-xs text-slate-400 mt-1">This month</p>
            </div>

            <div className="glass-dark rounded-2xl p-6 border border-slate-700/30">
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 bg-purple-500/20 rounded-lg">
                  <Target className="w-5 h-5 text-purple-400" />
                </div>
                <p className="text-slate-400 text-sm">Achievements</p>
              </div>
              <p className="text-3xl font-bold text-white">
                {user.achievements.filter(a => a.unlockedAt).length}/{user.achievements.length}
              </p>
              <p className="text-xs text-slate-400 mt-1">Unlocked</p>
            </div>
          </div>

          {/* Energy Score History */}
          <div className="glass-dark rounded-2xl p-6 border border-slate-700/30 mb-8">
            <h2 className="text-lg font-semibold text-white mb-4">Energy Score Trend</h2>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={scoreHistory}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(100, 116, 139, 0.1)" />
                <XAxis dataKey="date" stroke="rgba(148, 163, 184, 0.5)" />
                <YAxis stroke="rgba(148, 163, 184, 0.5)" domain={[0, 100]} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(15, 23, 42, 0.8)',
                    border: '1px solid rgba(100, 116, 139, 0.3)',
                    borderRadius: '8px',
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="score"
                  stroke="#10b981"
                  strokeWidth={3}
                  dot={{ fill: '#10b981', r: 5 }}
                  activeDot={{ r: 7 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Achievements */}
          <div className="glass-dark rounded-2xl p-6 border border-slate-700/30">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold text-white">Achievements</h2>
              <div className="flex items-center gap-2 text-sm text-slate-400">
                <Trophy className="w-4 h-4 text-yellow-400" />
                <span>{user.achievements.filter(a => a.unlockedAt).length} unlocked</span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {user.achievements.map((achievement) => (
                <div
                  key={achievement.id}
                  className={`rounded-xl p-4 border transition-all ${achievement.unlockedAt
                      ? 'bg-gradient-to-br from-yellow-500/10 to-orange-500/10 border-yellow-500/30'
                      : 'glass-dark border-slate-700/30 opacity-60'
                    }`}
                >
                  <div className="flex items-start gap-3">
                    <div className={`text-3xl ${achievement.unlockedAt ? '' : 'grayscale opacity-50'}`}>
                      {achievement.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-white font-semibold mb-1">{achievement.name}</h3>
                      <p className="text-xs text-slate-400 mb-2">{achievement.description}</p>

                      {/* Progress Bar */}
                      <div className="mb-2">
                        <div className="h-1.5 w-full bg-slate-700/50 rounded-full overflow-hidden">
                          <div
                            className={`h-full transition-all duration-300 ${achievement.unlockedAt
                                ? 'bg-gradient-to-r from-yellow-500 to-orange-400'
                                : 'bg-slate-600'
                              }`}
                            style={{ width: `${(achievement.progress / achievement.target) * 100}%` }}
                          />
                        </div>
                      </div>

                      <div className="flex items-center justify-between text-xs">
                        <span className="text-slate-400">
                          {achievement.progress}/{achievement.target}
                        </span>
                        {achievement.unlockedAt && (
                          <span className="text-yellow-400 flex items-center gap-1">
                            <Star className="w-3 h-3 fill-current" />
                            Unlocked
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </main>
      </div>

      <Navigation />
    </div>
  )
}
