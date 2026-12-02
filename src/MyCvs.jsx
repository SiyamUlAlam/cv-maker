import { useEffect, useState } from 'react'
import { supabase } from './lib/supabase'
import { SAMPLE, TEMPLATES } from './cvSchema'
export default function MyCvs({ onOpen }) {
  const [list, setList] = useState(null), [err, setErr] = useState('')
  const load = async () => {
    const { data, error } = await supabase.from('cvs').select('id,title,template,updated_at').order('updated_at', { ascending: false })
    if (error) setErr(error.message); else setList(data)
  }
  useEffect(() => { load() }, [])
  async function create() {
    const { data, error } = await supabase.from('cvs').insert({ title: 'My CV', data: SAMPLE }).select('id').single()
    if (error) setErr(error.message); else onOpen(data.id)
  }
  async function remove(id) {
    if (!confirm('Delete this CV? This cannot be undone.')) return
    await supabase.from('cvs').delete().eq('id', id); load()
  }
  return (
    <div className="wrap narrow"><div className="panel">
      <div className="ph">My CVs <button className="light" onClick={create}>New CV</button></div>
      {err && <p role="alert" className="msg pad">{err}</p>}
      {list && list.length === 0 && <p className="mu pad">You have no CVs yet. Choose New CV to start.</p>}
      {(list || []).map((c) => (
        <div className="prow" key={c.id}>
          <div><b>{c.title}</b><div className="mu">{(TEMPLATES[c.template] || {}).name} · edited {new Date(c.updated_at).toLocaleDateString()}</div></div>
          <div className="row"><button onClick={() => onOpen(c.id)}>Open</button><button onClick={() => remove(c.id)}>Delete</button></div>
        </div>))}
    </div></div>
  )
}