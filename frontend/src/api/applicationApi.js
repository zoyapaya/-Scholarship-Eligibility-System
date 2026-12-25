import client from './client'

export const applicationApi = {
  create: async (scholarshipId, applicant_data) =>
    (await client.post('/applications/', { scholarship: scholarshipId, applicant_data })).data,
  mine: async () => (await client.get('/applications/mine/')).data,
  get: async (id) => (await client.get(`/applications/${id}/`)).data,
  reviewList: async (params = {}) =>
    (await client.get('/applications/review/', { params })).data,
  stats: async () => (await client.get('/applications/stats/')).data,
  updateStatus: async (id, status, note = '') =>
    (await client.post(`/applications/${id}/status/`, { status, note })).data,
  reevaluate: async (id) => (await client.post(`/applications/${id}/reevaluate/`)).data,
  score: async (id, payload) =>
    (await client.post(`/applications/${id}/score/`, payload)).data,
}