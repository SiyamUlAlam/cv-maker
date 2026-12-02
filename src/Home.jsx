import { TEMPLATES } from './cvSchema'
const WHO = {
  academic: 'PhD, MS and research applications, with publications up front.',
  ats: 'Industry jobs that use applicant tracking systems.',
  europass: 'European jobs, Erasmus and scholarships.',
  bd: 'Jobs in Bangladesh, with personal information.',
  us: 'US and Canada jobs, with no personal details.',
  scholarship: 'DAAD, Chevening, Fulbright, MEXT, CSC and similar awards.',
  dev: 'Software roles, with skills and projects first.',
  modern: 'Two columns with a sidebar, for design-friendly roles.',
  minimal: 'A clean, plain layout that suits any application.',
  faculty: 'Lecturer and faculty posts, with teaching and research.',
}
export default function Home({ authSlot }) {
  const n = Object.keys(TEMPLATES).length
  return (
    <>
      <section className="hero"><div className="wrap hero-in">
        <div>
          <h1>Build your CV in the format your application needs</h1>
          <p>Fill in your details once. Switch between formats for study abroad, scholarships and jobs, then save a print-ready PDF.</p>
        </div>
        <div className="hero-card">{authSlot}</div>
      </div></section>
      <div className="ticker"><div className="wrap"><span className="tag">Highlighted</span><span>{n} CV formats for study abroad, scholarships and job applications</span></div></div>
      <section className="wrap glance">
        <div><span>{n}</span>CV formats available</div>
        <div><span>Free</span>for every student and graduate</div>
        <div><span>A4</span>print-ready PDF</div>
      </section>
      <section className="wrap" id="formats"><div className="panel">
        <div className="ph">CV formats <span className="badge">{n}</span></div>
        {Object.entries(TEMPLATES).map(([k, t]) => (
          <div className="prow" key={k}><div><b>{t.name}</b><div className="mu">{WHO[k]}</div></div><span className="chev" /></div>))}
      </div></section>
      <section className="wrap"><div className="panel">
        <div className="ph">How it works</div>
        <div className="prow"><div><b>1. Create a free account</b><div className="mu">Your CVs are saved so you can come back and edit them.</div></div></div>
        <div className="prow"><div><b>2. Fill in your details once</b><div className="mu">Education, publications, skills, awards and more.</div></div></div>
        <div className="prow"><div><b>3. Choose a format and save as PDF</b><div className="mu">Use your browser’s print dialog.</div></div></div>
      </div></section>
    </>
  )
}