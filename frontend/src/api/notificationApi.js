import client from './client'

export const notificationApi = {
  list: async (unreadOnly = false) =>
    (await client.get('/notifications/', { params: unreadOnly ? { unread: 1 } : {} })).data,
  markRead: async (id) => (await client.post(`/notifications/${id}/read/`)).data,
  markAllRead: async () => (await client.post('/notifications/read-all/')).data,
}