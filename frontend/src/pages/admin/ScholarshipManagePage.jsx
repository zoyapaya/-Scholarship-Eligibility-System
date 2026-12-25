import { useEffect, useState } from 'react'
import { scholarshipApi } from '../../api/scholarshipApi.js'
import AppLayout from '../../components/layout/AppLayout.jsx'

const EMPTY = {
  title: '',
  description: '',
  amount: '0',
  currency: 'AFN',
  number_of_awards: 1,
  application_start: '',
  application_end: '',
  status: 'DRAFT',
}

export default function ScholarshipManagePage() {
  const [list, setList] = useState([])
  const [form, setForm] = useState(EMPTY)
  const [editingId, setEditingId] = useState(null)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  const load = async () => {
    try { setList(await scholarshipApi.listManage()) }
    catch { setError('Could not load scholarships.') }
  }

  useEffect(() => { load() }, [])

  const onChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value })

  const reset = () => { setForm(EMPTY); setEditingId(null); setError('') }

  const submit = async (e) => {
    e.preventDefault()
    setBusy(true); setError('')
    try {
      const payload = {
        ...form,
        amount: Number(form.amount),
        number_of_awards: Number(form.number_of_awards),
        application_start: form.application_start,
        application_end: form.application_end,
      }
      if (editingId) await scholarshipApi.update(editingId, payload)
      else await scholarshipApi.create(payload)
      await load()
      reset()
    } catch (err) {
      const d = err?.response?.data
      setError(typeof d === 'string' ? d : JSON.stringify(d))
    } finally { setBusy(false) }
  }

  const edit = (s) => {
    setEditingId(s.id)
    setForm({
      title: s.title,
      description: s.description,
      amount: String(s.amount),
      currency: s.currency,
      number_of_awards: s.number_of_awards,
      application_start: s.application_start.slice(0, 16),
      application_end: s.application_end.slice(0, 16),
      status: s.status,
    })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const remove = async (id) => {
    if (!confirm('Delete this scholarship?')) return
    try { await scholarshipApi.remove(id); await load() }
    catch { setError('Delete failed.') }
  }

  return (
    <AppLayout>
      <div className="page-header">
        <h1>Manage Scholarships</h1>
        <p>Create, update, and publish scholarship opportunities.</p>
      </div>

      <div className="card" style={{ marginBottom: 24 }}>
        <div className="card-header">
          <h3 style={{ margin: 0 }}>{editingId ? 'Edit scholarship' : 'New scholarship'}</h3>
          {editingId && <button className="button button-quiet" onClick={reset}>Cancel</button>}
        </div>
        <form className="card-body" onSubmit={submit}>
          <div className="form-grid">
            <label>Title
              <input name="title" required value={form.title} onChange={onChange} />
            </label>
            <label>Status
              <select name="status" value={form.status} onChange={onChange}>
                <option value="DRAFT">Draft</option>
                <option value="PUBLISHED">Published</option>
                <option value="CLOSED">Closed</option>
              </select>
            </label>
            <label>Amount
              <input name="amount" type="number" step="0.01" required value={form.amount} onChange={onChange} />
            </label>
            <label>Currency
              <input name="currency" required value={form.currency} onChange={onChange} />
            </label>
            <label>Number of awards
              <input name="number_of_awards" type="number" min="1" required value={form.number_of_awards} onChange={onChange} />
            </label>
            <label>Opens
              <input name="application_start" type="datetime-local" required value={form.application_start} onChange={onChange} />
            </label>
            <label>Closes
              <input name="application_end" type="datetime-local" required value={form.application_end} onChange={onChange} />
            </label>
          </div>
          <label style={{ display: 'block', marginTop: 12 }}>Description
            <textarea
              name="description"
              required
              rows={4}
              value={form.description}
              onChange={onChange}
            />
          </label>
          {error && <p className="form-result error">{error}</p>}
          <div style={{ marginTop: 16 }}>
            <button className="button button-primary" disabled={busy}>
              {busy ? 'Saving…' : editingId ? 'Update' : 'Create'}
            </button>
          </div>
        </form>
      </div>

      <div className="card">
        <div className="card-header"><h3 style={{ margin: 0 }}>All scholarships</h3></div>
        <div className="card-body" style={{ padding: 0 }}>
          {list.length === 0 ? (
            <div className="notif-empty">No scholarships yet.</div>
          ) : (
            <table className="data-table">
              <thead>
                <tr>
                  <th>Title</th><th>Status</th><th>Amount</th><th>Closes</th><th></th>
                </tr>
              </thead>
              <tbody>
                {list.map((s) => (
                  <tr key={s.id}>
                    <td>{s.title}</td>
                    <td>
                      <span className={`badge ${
                        s.status === 'PUBLISHED' ? 'badge-success'
                        : s.status === 'CLOSED' ? 'badge-muted'
                        : 'badge-warning'
                      }`}>{s.status}</span>
                    </td>
                    <td>{s.amount} {s.currency}</td>
                    <td>{new Date(s.application_end).toLocaleDateString()}</td>
                    <td style={{ textAlign: 'end' }}>
                      <button className="button button-quiet" onClick={() => edit(s)}>Edit</button>
                      <button className="button button-quiet" onClick={() => remove(s.id)}>Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </AppLayout>
  )
}