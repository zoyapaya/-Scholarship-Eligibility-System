import { useEffect, useRef, useState } from 'react'
import { notificationApi } from '../../api/notificationApi.js'

export default function NotificationsPanel() {
  const [open, setOpen] = useState(false)
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(false)
  const ref = useRef(null)

  const load = async () => {
    setLoading(true)
    try { setItems(await notificationApi.list()) }
    catch { /* silent */ }
    finally { setLoading(false) }
  }

  useEffect(() => { load() }, [])

  useEffect(() => {
    const onDoc = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false)
    }
    document.addEventListener('mousedown', onDoc)
    return () => document.removeEventListener('mousedown', onDoc)
  }, [])

  const unread = items.filter((i) => !i.is_read).length

  const markAll = async () => { await notificationApi.markAllRead(); load() }
  const markOne = async (id) => { await notificationApi.markRead(id); load() }

  return (
    <div className="notif-wrap" ref={ref}>
      <button
        className="notif-bell"
        onClick={() => { setOpen((o) => !o); if (!open) load() }}
        aria-label="Notifications"
      >
        🔔
        {unread > 0 && <span className="notif-badge">{unread}</span>}
      </button>
      {open && (
        <div className="notif-panel">
          <div className="notif-head">
            <strong>Notifications</strong>
            {unread > 0 && (
              <button className="notif-link" onClick={markAll}>Mark all read</button>
            )}
          </div>
          <div className="notif-list">
            {loading && <div className="notif-empty">Loading…</div>}
            {!loading && items.length === 0 && (
              <div className="notif-empty">No notifications yet</div>
            )}
            {items.map((n) => (
              <div
                key={n.id}
                className={`notif-item ${n.is_read ? '' : 'unread'}`}
                onClick={() => !n.is_read && markOne(n.id)}
              >
                <div className="notif-title">{n.title}</div>
                <div className="notif-body">{n.message}</div>
                <div className="notif-time">
                  {new Date(n.created_at).toLocaleString()}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}