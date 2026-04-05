import { useNotifications } from '../hooks/useNotifications'
import { Bell, Check } from 'lucide-react'
import { useState } from 'react'

export function NotificationBell() {
  const { notifications, unreadCount, markAsRead, enableNotifications, isSubscribing } = useNotifications()
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative p-2 text-gray-400 hover:text-white transition-colors rounded-full hover:bg-white/5"
      >
        <Bell className="w-6 h-6" />
        {unreadCount > 0 && (
          <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white transform translate-x-1/2 -translate-y-1/2 bg-indigo-600 rounded-full">
            {unreadCount}
          </span>
        )}
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-80 bg-[#0f1115] border border-white/10 rounded-xl shadow-2xl z-50 overflow-hidden">
          <div className="p-4 border-b border-white/10 flex justify-between items-center bg-white/5">
            <h3 className="font-semibold text-white">Notifications</h3>
            <button
              onClick={() => enableNotifications()}
              disabled={isSubscribing}
              className="text-xs text-indigo-400 hover:text-indigo-300 font-medium disabled:opacity-50"
            >
              {isSubscribing ? 'Enabling...' : 'Enable Push'}
            </button>
          </div>

          <div className="max-h-96 overflow-y-auto">
            {notifications.length === 0 ? (
              <div className="p-8 text-center text-gray-500 italic">
                No notifications yet
              </div>
            ) : (
              notifications.map((n: any) => (
                <div
                  key={n.id}
                  className={`p-4 border-b border-white/5 hover:bg-white/[0.02] transition-colors flex gap-3 ${
                    !n.is_read ? 'bg-indigo-500/5' : ''
                  }`}
                >
                  <div className="flex-1">
                    <p className="text-sm font-medium text-white">{n.title}</p>
                    <p className="text-xs text-gray-400 mt-1">{n.body}</p>
                    <p className="text-[10px] text-gray-600 mt-2">
                      {new Date(n.created_at).toLocaleTimeString()}
                    </p>
                  </div>
                  {!n.is_read && (
                    <button
                      onClick={() => markAsRead(n.id)}
                      className="p-1 text-indigo-400 hover:bg-indigo-400/10 rounded"
                    >
                      <Check className="w-4 h-4" />
                    </button>
                  )}
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  )
}
