import {Link} from 'react-router-dom';
import LessonMenu from '../components/LessonMenu';
import {modules} from '../data/curriculum';
import {lessons} from '../data/lessons';
import {load} from '../lib/progress';
export default function Path(){
  const next=lessons.find(l=>!load().done.includes(l.id))??lessons[0];
  return <main className="page"><LessonMenu/>
    <section className="grow stack"><div className="row"><h1>Your learning path</h1><Link className="btn r" to={`/lesson/${next.id}`}>Continue</Link></div>
      {modules.map((m,i)=><div className="card row" key={m}><span className="num" style={{background:i?'#fff':'var(--g)'}}>{i+1}</span><div><h3>{m}</h3><span>{i===2?'Starter lessons available':'In development'}</span></div></div>)}
    </section></main>;
}
