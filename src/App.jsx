import { useEffect, useState } from 'react'
import { supabase } from './lib/supabase'
import Auth from './Auth'
import Home from './Home'
import MyCvs from './MyCvs'
import Editor from './Editor'
const SITE = 'https://uftb.ac.bd'
const ACAD = [['Faculty & Departments', SITE + '/academics/faculty-and-departments'], ['Institutes', SITE + '/academics/institutes'], ['Centers & Cells', SITE + '/academics/centers-and-cells'], ['Research', SITE + '/research-activities-1'], ['Admissions', SITE + '/admission-information']]
const CAMPUS = [['Club Activities', SITE + '/club-activities/club-activities-1'], ['News and Events', SITE + '/news-and-events'], ['Photo Gallery', SITE + '/photo-gallery']]
const QUICK = [['Download Form', SITE + '/download-form'], ['Career', 'https://jobs.uftb.ac.bd/'], ['UMS', 'https://ums.uftb.ac.bd/'], ['LMS', 'https://moodle.uftb.ac.bd/'], ['Contact', SITE + '/contact']]
const Links = ({ list }) => <ul>{list.map(([l, u]) => <li key={l}><a href={u}>{l}</a></li>)}</ul>
export default function App() {
  const [session, setSession] = useState(undefined), [openId, setOpenId] = useState(null), [view, setView] = useState('home'), [logo, setLogo] = useState(true)
  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setSession(data.session))
    const { data } = supabase.auth.onAuthStateChange((_e, s) => { setSession(s); if (!s) { setOpenId(null); setView('home') } })
    return () => data.subscription.unsubscribe()
  }, [])
  if (session === undefined) return null
  const go = (v) => { setOpenId(null); setView(v) }
  let body, title
  if (view === 'home') body = <Home authSlot={session ? <div><h2>Welcome back</h2><p className="mu">Open your saved CVs or start a new one.</p><button className="pri" onClick={() => go('cvs')}>Open My CVs</button></div> : <Auth />} />
  else if (!session) { title = 'Sign in'; body = <div className="wrap narrow"><div className="panel"><Auth /></div></div> }
  else { title = openId ? 'CV Editor' : 'My CVs'; body = openId ? <Editor id={openId} onBack={() => setOpenId(null)} /> : <MyCvs onOpen={setOpenId} /> }
  return (
    <>
      <header className="site"><div className="wrap hgrid">
        <div className="logobox">{logo ? <img src="/uftb-logo.png" alt="UFTB logo" onError={() => setLogo(false)} /> : <span className="mark">UFTB</span>}</div>
        <div className="toprow">
          <span className="uni">University of Frontier Technology, Bangladesh</span>
          <div className="tools">
            <a className="soc" href="https://www.facebook.com/uftb.ac.bd.official" aria-label="Facebook">f</a>
            <a className="soc" href="https://bd.linkedin.com/school/uftb/" aria-label="LinkedIn">in</a>
            {session
              ? <button className="pill" onClick={() => supabase.auth.signOut()}>Sign out</button>
              : <><button className="login" onClick={() => go('cvs')}>Login</button><button className="pill" onClick={() => go('cvs')}>Sign up</button></>}
          </div>
        </div>
        <nav className="navr">
          <button className={view === 'home' ? 'on' : ''} onClick={() => go('home')}>Home</button>
          <button onClick={() => { go('home'); setTimeout(() => document.getElementById('formats')?.scrollIntoView({ behavior: 'smooth' }), 50) }}>CV Formats</button>
          <button className={view === 'cvs' ? 'on' : ''} onClick={() => go('cvs')}>My CVs</button>
          <a href={SITE}>UFTB Website</a><a href="https://jobs.uftb.ac.bd/">Career</a>
        </nav>
      </div></header>
      {title && <div className="band"><div className="wrap"><h2>{title}</h2><div className="crumbs"><button onClick={() => go('home')}>Home</button> / <b>{title}</b></div></div></div>}
      <div className="page">{body}</div>
      <footer className="foot"><div className="wrap fgrid">
        <div><h4>Contact Details</h4><p><b>Address</b><br />Kaliakair, Gazipur-1750, Bangladesh.</p><p><b>Call Us</b><br />09666775534</p><p><b>Email</b><br />info@uftb.ac.bd</p></div>
        <div><h4>Academic</h4><Links list={ACAD} /></div>
        <div><h4>Campus Life</h4><Links list={CAMPUS} /></div>
        <div><h4>Quick Links</h4><Links list={QUICK} /></div>
      </div><div className="wrap copy">Copyright © 2026 All Rights Reserved. University of Frontier Technology, Bangladesh</div></footer>
    </>
  )
}