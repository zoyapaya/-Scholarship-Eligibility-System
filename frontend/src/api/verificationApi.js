import client from './client'

export const verificationApi = {
  submit: async ({ document_type, file }) => {
    const fd = new FormData()
    fd.append('document_type', document_type)
    fd.append('file', file)
    const { data } = await client.post('/verification/submit/', fd, {
      headers: { 'Content-Type': 'multipart/form-data' },
    })
    return data
  },
  mine: async () => (await client.get('/verification/me/')).data,
  pending: async () => (await client.get('/verification/pending/')).data,
  stats: async () => (await client.get('/verification/stats/')).data,   // ← new
  approve: async (id) => (await client.post(`/verification/${id}/approve/`)).data,
  reject: async (id, rejection_reason) =>
    (await client.post(`/verification/${id}/reject/`, { rejection_reason })).data,
}