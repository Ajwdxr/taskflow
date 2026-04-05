import { ReactNode, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { LayoutDashboard, CheckSquare, Layers, Settings, LogOut, Menu, X, Plus } from 'lucide-react'
import Button from '../ui/Button'
import { supabase } from '../../lib/supabase'
import { useAuthStore } from '../../features/auth/store/authStore'
import { NotificationBell } from '../../features/notifications/components/NotificationBell'

interface ShellProps {
  children: ReactNode
}

export default function Shell({ children }: ShellProps) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  const location = useLocation()
  const { user } = useAuthStore()

  const navItems = [
    { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { name: 'My Tasks', href: '/tasks', icon: CheckSquare },
    { name: 'Projects', href: '/projects', icon: Layers },
    { name: 'Settings', href: '/settings', icon: Settings },
  ]

  const handleSignOut = async () => {
    await supabase.auth.signOut()
  }

  return (
    <div className="flex min-h-screen bg-slate-50 dark:bg-slate-950">
      {/* Mobile Backdrop */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 z-40 bg-slate-900/50 backdrop-blur-sm lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed inset-y-0 left-0 z-50 w-64 transform bg-white transition-transform duration-300 ease-in-out dark:bg-slate-900 lg:relative lg:translate-x-0
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="flex h-full flex-col border-r border-slate-200 dark:border-slate-800">
          {/* Logo */}
          <div className="flex h-16 items-center justify-between px-6">
            <Link to="/dashboard" className="flex items-center space-x-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-white font-bold">T</div>
              <span className="text-xl font-bold text-slate-800 dark:text-white">TaskFlow</span>
            </Link>
            <button className="lg:hidden" onClick={() => setIsSidebarOpen(false)}>
              <X className="h-6 w-6 text-slate-500" />
            </button>
          </div>

          {/* Quick Create */}
          <div className="px-4 py-4">
            <Button className="w-full" leftIcon={<Plus className="h-4 w-4" />}>
              New Task
            </Button>
          </div>

          {/* Nav Items */}
          <nav className="flex-1 space-y-1 px-4 overflow-y-auto">
            {navItems.map((item) => {
              const isActive = location.pathname === item.href
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`
                    flex items-center space-x-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors
                    ${isActive 
                      ? 'bg-indigo-50 text-indigo-600 dark:bg-indigo-900/20 dark:text-indigo-400' 
                      : 'text-slate-600 hover:bg-slate-50 dark:text-slate-400 dark:hover:bg-slate-800'
                    }
                  `}
                >
                  <item.icon className="h-5 w-5" />
                  <span>{item.name}</span>
                </Link>
              )
            })}
          </nav>

          {/* User Section */}
          <div className="mt-auto border-t border-slate-200 p-4 dark:border-slate-800">
            <div className="flex items-center space-x-3 px-2 mb-4">
              <div className="h-10 w-10 rounded-full bg-slate-200 dark:bg-slate-800 flex items-center justify-center font-bold text-slate-500">
                {user?.email?.[0].toUpperCase()}
              </div>
              <div className="flex-1 overflow-hidden">
                <p className="text-sm font-medium text-slate-800 dark:text-slate-200 truncate">{user?.email}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400 truncate">Free Plan</p>
              </div>
            </div>
            <button 
              onClick={handleSignOut}
              className="flex w-full items-center space-x-3 rounded-lg px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-50 dark:hover:bg-red-900/10"
            >
              <LogOut className="h-5 w-5" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-h-screen">
        {/* Top Header */}
        <header className="flex h-16 items-center justify-between px-6 lg:px-10 border-b border-slate-200 bg-white dark:bg-slate-900 dark:border-slate-800 lg:bg-transparent lg:border-none">
          <div className="flex items-center space-x-2 lg:hidden">
            <Link to="/dashboard" className="flex items-center space-x-2">
               <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-white font-bold">T</div>
               <span className="text-xl font-bold text-slate-800 dark:text-white">TaskFlow</span>
            </Link>
          </div>
          
          <div className="flex-1 lg:flex justify-end items-center gap-4 hidden lg:contents">
             <div className="hidden lg:block">
                {/* Search or other desktop items */}
             </div>
             <div className="flex items-center gap-4">
                <NotificationBell />
                <button 
                  onClick={() => setIsSidebarOpen(true)}
                  className="lg:hidden"
                >
                  <Menu className="h-6 w-6 text-slate-500" />
                </button>
             </div>
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center gap-4 lg:hidden">
            <NotificationBell />
            <button onClick={() => setIsSidebarOpen(true)}>
              <Menu className="h-6 w-6 text-slate-500" />
            </button>
          </div>
        </header>

        <div className="flex-1 p-6 lg:p-10 max-w-7xl mx-auto w-full">
          {children}
        </div>
      </main>
    </div>
  )
}
