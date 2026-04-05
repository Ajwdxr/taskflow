import { supabase } from '../../../lib/supabase'

export async function savePushSubscription(subscription: PushSubscription, deviceName: string = 'Browser') {
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) throw new Error('Not authenticated')

  const { error } = await (supabase
    .from('push_subscriptions') as any)
    .upsert({
      user_id: user.id,
      subscription: JSON.parse(JSON.stringify(subscription)),
      device_name: deviceName,
      is_active: true
    }, { onConflict: 'user_id, subscription' })

  if (error) throw error
}

export async function getNotifications() {
  const { data, error } = await (supabase
    .from('notifications') as any)
    .select('*')
    .order('created_at', { ascending: false })
    .limit(50)

  if (error) throw error
  return data
}

export async function markNotificationAsRead(id: string) {
  const { error } = await (supabase
    .from('notifications') as any)
    .update({ is_read: true })
    .eq('id', id)

  if (error) throw error
}
