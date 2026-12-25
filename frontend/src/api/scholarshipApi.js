import client from './client'

export const scholarshipApi = {
  listPublic: async () => (await client.get('/scholarships/')).data,
  getPublic: async (id) => (await client.get(`/scholarships/${id}/`)).data,
  listManage: async () => (await client.get('/scholarships/manage/')).data,
  create: async (payload) => (await client.post('/scholarships/manage/', payload)).data,
  update: async (id, payload) => (await client.patch(`/scholarships/manage/${id}/`, payload)).data,
  remove: async (id) => (await client.delete(`/scholarships/manage/${id}/`)).data,
}