import { useEffect, useRef, useState } from 'react'
import { supabase } from './lib/supabase'
import { PERSONAL, SECTIONS, TEMPLATES } from './cvSchema'
import CvPreview from './CvPreview'
const Field = ({ label, value, onChange, area }) => (
  <label className="f">{label}
    {area ? <textarea value={value || ''} onChange={(e) => onChange(e.target.value)} /> : <input value={value || ''} onChange={(e) => onChange(e.target.value)} />}
  </label>
)
export default function Editor({ id, onBack }) {
  const [cv, setCv] = useState(null), [status, setStatus] = useState(''), first = useRef(true)
  useEffect(() => {
    supabase.from('cvs').select('*').eq('id', id).single().then(({ data, error }) => {
      if (error) setStatus(error.message); else setCv(data)
    })
  }, [id])
  useEffect(() => {
    if (!cv) return
    if (first.current) { first.current = false; return }
    setStatus('Saving…')
    const h = setTimeout(async () => {
      const { error } = await supabase.from('cvs').update({
        title: cv.title, template: cv.template, data: cv.data, show_personal: cv.show_personal, updated_at: new Date().toISOString(),
      }).eq('id', id)
      setStatus(error ? 'Could not save: ' + error.message : 'Saved')
    }, 800)
    return () => clearTimeout(h)
  }, [cv])
  if (!cv) return <main className="list"><p className="mu">{status || 'Loading…'}</p></main>
  const setData = (k, v) => setCv({ ...cv, data: { ...cv.data, [k]: v } })
  const setItem = (k, i, f, v) => setData(k, cv.data[k].map((o, j) => (j === i ? { ...o, [f]: v } : o)))
  return (
    <div className="app">
      <div className="form">
        <div className="bar">
          <button onClick={onBack}>All CVs</button><span className="mu">{status}</span>
          <button className="pri" onClick={() => window.print()}>Print / Save as PDF</button>
        </div>
        <fieldset><legend>Format</legend>
          <Field label="CV name" value={cv.title} onChange={(v) => setCv({ ...cv, title: v })} />
          <label className="f">Format
            <select value={cv.template} onChange={(e) => setCv({ ...cv, template: e.target.value, show_personal: TEMPLATES[e.target.value].personal })}>
              {Object.entries(TEMPLATES).map(([k, t]) => <option key={k} value={k}>{t.name}</option>)}
            </select></label>
        </fieldset>
        <fieldset><legend>Personal details</legend>
          {PERSONAL.map(([k, l, area]) => <Field key={k} label={l} area={area} value={cv.data[k]} onChange={(v) => setData(k, v)} />)}
          <label className="chk"><input type="checkbox" checked={cv.show_personal} onChange={(e) => setCv({ ...cv, show_personal: e.target.checked })} /> Show birth date, parents and marital status on the CV</label>
        </fieldset>
        {SECTIONS.map(([k, title, fields]) => (
          <fieldset key={k}><legend>{title}</legend>
            {(cv.data[k] || []).map((o, i) => (
              <div className="item" key={i}>
                {fields.map(([f, l, area]) => <Field key={f} label={l} area={area} value={o[f]} onChange={(v) => setItem(k, i, f, v)} />)}
                <div className="row">
                  <button disabled={i === 0} onClick={() => { const a = [...cv.data[k]]; [a[i - 1], a[i]] = [a[i], a[i - 1]]; setData(k, a) }}>Move up</button>
                  <button onClick={() => setData(k, cv.data[k].filter((_, j) => j !== i))}>Remove</button>
                </div>
              </div>))}
            <div className="row"><button onClick={() => setData(k, [...(cv.data[k] || []), Object.fromEntries(fields.map(([f]) => [f, '']))])}>Add entry</button></div>
          </fieldset>))}
      </div>
      <div className="preview"><CvPreview data={cv.data} template={cv.template} showPersonal={cv.show_personal} /></div>
    </div>
  )
}
