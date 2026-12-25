import axios from 'axios'

const API_BASE =
  import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000/api'

export const client = axios.create({ baseURL: API_BASE })

client.interceptors.request.use((config) => {
  const access = localStorage.getItem('ku-access-token')
  if (access) config.headers.Authorization = `Bearer ${access}`
  return config
})

let refreshing = null

client.interceptors.response.use(
  (r) => r,
  async (error) => {
    const { response, config } = error
    if (!response || response.status !== 401 || config._retry) {
      return Promise.reject(error)
    }
    const refresh = localStorage.getItem('ku-refresh-token')
    if (!refresh) return Promise.reject(error)

    config._retry = true
    refreshing =
      refreshing ||
      axios
        .post(`${API_BASE}/accounts/token/refresh/`, { refresh })
        .then((res) => {
          localStorage.setItem('ku-access-token', res.data.access)
          return res.data.access
        })
        .catch((err) => {
          localStorage.removeItem('ku-access-token')
          localStorage.removeItem('ku-refresh-token')
          window.location.href = '/login'
          throw err
        })
        .finally(() => {
          refreshing = null
        })

    const access = await refreshing
    config.headers.Authorization = `Bearer ${access}`
    return client(config)
  }
)

export default client