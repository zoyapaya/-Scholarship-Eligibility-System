import client from './client'

export const authApi = {
  login: async (username, password) => {
    const { data } = await client.post('/accounts/login/', { username, password })
    localStorage.setItem('ku-access-token', data.access)
    localStorage.setItem('ku-refresh-token', data.refresh)
    return data
  },

  register: async (payload) => {
    const { data } = await client.post('/accounts/register/', payload)
    return data
  },

  me: async () => {
    const { data } = await client.get('/accounts/me/')
    return data
  },

  changePassword: async ({ old_password, new_password, new_password_confirm }) => {
    const { data } = await client.post('/accounts/change-password/', {
      old_password,
      new_password,
      new_password_confirm,
    })
    return data
  },

  updateProfile: async (payload) => {
    const { data } = await client.patch('/accounts/profile/', payload)
    return data
  },

  logout: () => {
    localStorage.removeItem('ku-access-token')
    localStorage.removeItem('ku-refresh-token')
  },
}