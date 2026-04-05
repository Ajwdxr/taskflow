import { useState } from 'react'
import Shell from '../../../components/layout/Shell'
import { CheckCircle2, Clock, ListChecks, TrendingUp, LayoutGrid, List } from 'lucide-react'
import TaskList from '../../tasks/components/TaskList'
import KanbanBoard from '../../projects/components/KanbanBoard'
import Button from '../../../components/ui/Button'
import { clsx } from 'clsx'

export default function DashboardPage() {
  const [view, setView] = useState<'list' | 'kanban'>('list')
  
  const stats = [
    { name: 'Completed Tasks', value: '12', icon: CheckCircle2, color: 'text-emerald-500', bg: 'bg-emerald-50' },
    { name: 'Pending Tasks', value: '8', icon: ListChecks, color: 'text-indigo-500', bg: 'bg-indigo-50' },
    { name: 'Overdue', value: '2', icon: Clock, color: 'text-rose-500', bg: 'bg-rose-50' },
    { name: 'Completion Rate', value: '68%', icon: TrendingUp, color: 'text-amber-500', bg: 'bg-amber-50' },
  ]

  return (
    <Shell>
      <div className="space-y-8">
        {/* Welcome Section */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-slate-800 dark:text-white">Dashboard</h1>
            <p className="mt-1 text-slate-500 dark:text-slate-400">Welcome back. Here's what's happening today.</p>
          </div>
          
          {/* View Switcher */}
          <div className="flex bg-slate-100 dark:bg-slate-900 p-1 rounded-xl w-fit">
            <button
              onClick={() => setView('list')}
              className={clsx(
                "flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-all",
                view === 'list' ? "bg-white shadow-sm text-indigo-600 dark:bg-slate-800" : "text-slate-500 hover:text-slate-700"
              )}
            >
              <List className="h-4 w-4" />
              <span>List</span>
            </button>
            <button
              onClick={() => setView('kanban')}
              className={clsx(
                "flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-all",
                view === 'kanban' ? "bg-white shadow-sm text-indigo-600 dark:bg-slate-800" : "text-slate-500 hover:text-slate-700"
              )}
            >
              <LayoutGrid className="h-4 w-4" />
              <span>Kanban</span>
            </button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className={clsx("grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4", view === 'kanban' && "hidden lg:grid")}>
          {stats.map((stat) => (
            <div key={stat.name} className="card p-6 border-none shadow-premium-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{stat.name}</p>
                  <h3 className="mt-1 text-2xl font-bold text-slate-800 dark:text-white">{stat.value}</h3>
                </div>
                <div className={`h-12 w-12 rounded-xl flex items-center justify-center ${stat.bg} dark:bg-slate-800`}>
                  <stat.icon className={`h-6 w-6 ${stat.color}`} />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Main Dashboard Content */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-4">
          {/* Active Area */}
          <div className="lg:col-span-3 space-y-6">
            <h2 className="text-xl font-bold text-slate-800 dark:text-white">
               {view === 'list' ? "Today's Focus" : "Project Board"}
            </h2>
            {view === 'list' ? <TaskList /> : <KanbanBoard />}
          </div>

          {/* Productivity Sidebar (hidden on mobile in Kanban view) */}
          <div className={clsx("space-y-6", view === 'kanban' && "hidden lg:block")}>
            <h2 className="text-xl font-bold text-slate-800 dark:text-white">Productivity</h2>
             <div className="card h-48 bg-indigo-600 border-none relative overflow-hidden">
                <div className="relative z-10 p-6 flex flex-col h-full justify-between">
                   <h3 className="text-lg font-bold text-white">Daily Streak</h3>
                   <div className="text-4xl font-black text-white">0 Days</div>
                </div>
                <div className="absolute -bottom-12 -right-12 h-44 w-44 rounded-full bg-indigo-500 opacity-20 blur-3xl"></div>
             </div>
             
             <div className="card h-48 bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800">
                <div className="p-6">
                   <h3 className="text-sm font-bold text-slate-500 dark:text-slate-400 mb-4">Project Progress</h3>
                   <div className="flex items-center justify-center h-24 text-center">
                      <p className="text-slate-400 text-sm">Create and complete tasks to see your project progress.</p>
                   </div>
                </div>
             </div>
          </div>
        </div>
      </div>
    </Shell>
  )
}
