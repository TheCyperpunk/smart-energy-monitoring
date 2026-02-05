import { type LucideIcon } from 'lucide-react'
import { ArrowUp, ArrowDown } from 'lucide-react'

interface StatCardProps {
  icon: LucideIcon
  title: string
  value: string
  subtitle: string
  trend?: string
  trendUp?: boolean
  gradient?: string
}

export default function StatCard({
  icon: Icon,
  title,
  value,
  subtitle,
  trend,
  trendUp = true,
  gradient = 'from-blue-500 to-cyan-400',
}: StatCardProps) {
  return (
    <div className="glass-dark rounded-2xl p-6 border border-slate-700/30 hover:border-slate-600/50 transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/10 group">
      <div className="flex items-start justify-between mb-4">
        <div className={`p-3 bg-gradient-to-r ${gradient} rounded-xl transform group-hover:scale-110 transition-transform duration-300`}>
          <Icon className="w-5 h-5 text-white" />
        </div>
        {trend && (
          <div className={`flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-semibold ${trendUp ? 'bg-green-500/20 text-green-300' : 'bg-red-500/20 text-red-300'}`}>
            {trendUp ? <ArrowUp className="w-3 h-3" /> : <ArrowDown className="w-3 h-3" />}
            {trend}
          </div>
        )}
      </div>

      <h3 className="text-slate-300 text-sm font-medium mb-1">{title}</h3>
      <div className="mb-3">
        <p className="text-3xl font-bold text-white">{value}</p>
        <p className="text-xs text-slate-400 mt-1">{subtitle}</p>
      </div>

      <div className="h-1 w-full bg-gradient-to-r from-slate-700/30 to-transparent rounded-full overflow-hidden">
        <div className={`h-full w-2/3 bg-gradient-to-r ${gradient} transition-all duration-500`} />
      </div>
    </div>
  )
}
