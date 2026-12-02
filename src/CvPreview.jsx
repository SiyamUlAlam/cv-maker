import { SECTIONS, TEMPLATES } from './cvSchema'
const B = (t) => <b>{t}</b>
const LINE = {
  education: (o) => [<>{B(o.degree)}{o.school ? `, ${o.school}` : ''}</>, o.year, o.detail],
  experience: (o) => [<>{B(o.role)}{o.org ? `, ${o.org}` : ''}</>, o.year, o.detail],
  teaching: (o) => [<>{B(o.role)}{o.org ? `, ${o.org}` : ''}</>, o.year, o.detail],
  publications: (o) => [o.citation, '', ''],
  projects: (o) => [B(o.name), o.year, o.detail],
  skills: (o) => [<>{B(o.group + ':')} {o.items}</>, '', ''],
  awards: (o) => [B(o.title), o.year, ''],
  training: (o) => [<>{B(o.title)}{o.org ? ` – ${o.org}` : ''}</>, '', ''],
  leadership: (o) => [<>{B(o.role)}{o.org ? `, ${o.org}` : ''}</>, o.year, ''],
  references: (o) => [<>{B(o.name)}<br />{o.title}<br />{o.contact}</>, '', ''],
}
export default function CvPreview({ data, template, showPersonal }) {
  const t = TEMPLATES[template] || TEMPLATES.academic
  const lines = [data.address, data.phone, data.email, data.links].filter(Boolean)
  const personal = [['Father’s name', data.father], ['Mother’s name', data.mother], ['Date of birth', data.dob],
    ['Nationality', data.nationality], ['Marital status', data.marital]].filter((r) => r[1])
  const sec = (k) => {
    if (k === 'contact') return <section key={k}><h3>Contact</h3>{lines.map((l, i) => <div key={i} className="cl">{l}</div>)}</section>
    if (k === 'objective') return data.objective ? <section key={k}><h3>{t.objective}</h3><div>{data.objective}</div></section> : null
    if (k === 'personal') return showPersonal && personal.length ? (
      <section key={k}><h3>Personal information</h3>
        <table><tbody>{personal.map((r) => <tr key={r[0]}><td><b>{r[0]}</b></td><td>{r[1]}</td></tr>)}</tbody></table>
      </section>) : null
    const s = SECTIONS.find((x) => x[0] === k), list = data[k] || []
    if (!list.length) return null
    return (
      <section key={k}><h3>{s[1]}</h3>
        {list.map((o, i) => { const r = LINE[k](o); return (
          <div className="li" key={i}>
            <div className="it"><div>{r[0]}</div><div className="r">{r[1]}</div></div>
            {r[2] ? <div className="d">{r[2]}</div> : null}
          </div>) })}
      </section>)
  }
  if (t.side) return (
    <div id="paper" className={`t-${template}`}>
      <h1>{data.name}</h1>
      <div className="cols"><aside>{t.side.map(sec)}</aside><div>{t.order.map(sec)}</div></div>
    </div>)
  return (
    <div id="paper" className={`t-${template}`}>
      <h1>{data.name}</h1>
      <div className="ct">{lines.join(' | ')}</div>
      {t.order.map(sec)}
    </div>
  )
}
