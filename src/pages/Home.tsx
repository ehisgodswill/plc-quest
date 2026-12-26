import {Link} from 'react-router-dom';
export default function Home(){
  return <main className="page">
    <section className="grow"><div style={{fontSize:110}} aria-hidden>🤖</div><h1 style={{fontSize:'clamp(32px,6vw,52px)'}}>Learn control. Fix real faults.</h1><p>From your first rung to commissioning a full system.</p></section>
    <section className="stack side"><div className="card yellow"><h2>Jump straight in</h2><p>No sign-up. Progress stays in this browser.</p><Link className="btn g" to="/path">Play as guest</Link></div>
      <div className="card"><h2>Keep progress everywhere</h2><Link className="btn b" to="/account">Sign in</Link></div></section>
  </main>;
}
