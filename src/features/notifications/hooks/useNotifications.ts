import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { getNotifications, markNotificationAsRead, savePushSubscription } from '../api'
import { subscribeUserToPush } from '../utils/push'
import toast from 'react-hot-toast'

export function useNotifications() {
  const queryClient = useQueryClient()

  const notificationsQuery = useQuery({
    queryKey: ['notifications'],
    queryFn: getNotifications
  })

  const markAsReadMutation = useMutation({
    mutationFn: markNotificationAsRead,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notifications'] })
    }
  })

  const subscribeMutation = useMutation({
    mutationFn: async () => {
      const subscription = await subscribeUserToPush()
      if (subscription) {
        await savePushSubscription(subscription)
      }
      return subscription
    },
    onSuccess: (sub) => {
      if (sub) {
        toast.success('Notifications enabled!')
      } else {
        toast.error('Failed to enable notifications')
      }
    },
    onError: (error: any) => {
      toast.error(error.message || 'Failed to enable notifications')
    }
  })

  const unreadCount = notificationsQuery.data?.filter((n: any) => !n.is_read).length || 0

  return {
    notifications: notificationsQuery.data || [],
    isLoading: notificationsQuery.isLoading,
    unreadCount,
    markAsRead: markAsReadMutation.mutate,
    enableNotifications: subscribeMutation.mutate,
    isSubscribing: subscribeMutation.isPending
  }
}
