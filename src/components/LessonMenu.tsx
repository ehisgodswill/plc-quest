import {NavLink} from 'react-router-dom';
import {lessons} from '../data/lessons';
import {load} from '../lib/progress';
export default function LessonMenu(){
  const {done}=load();
  return <nav className="card side menu"><h2>Lessons</h2>{lessons.map(l=>
    <NavLink key={l.id} to={`/lesson/${l.id}`}>{done.includes(l.id)?'✓':'○'} {l.id}. {l.title}</NavLink>)}</nav>;
}
