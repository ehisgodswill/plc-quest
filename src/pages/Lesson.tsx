import {useEffect,useRef,useState} from 'react';
import {useParams} from 'react-router-dom';
import LadderEditor from '../components/LadderEditor';
import LessonMenu from '../components/LessonMenu';
import VirtualPlant from '../components/VirtualPlant';
import {lessons,type Lesson as L} from '../data/lessons';
import {blankRung,freshState,scan,type Rung} from '../lib/plc';
import {load,save} from '../lib/progress';

const bits=(s:string)=>Object.fromEntries([...s].map((c,i)=>['I'+i,c==='1']));

function check(l:L,program:Rung[]){
  let s=freshState();
  for(const [n,[input,secs,expected]] of l.steps.entries()){
    for(let t=0;t<secs*10;t++)s=scan(program,s,bits(input),0.1);
    if(l.outputs.map((_,i)=>s.outputs['Q'+i]?'1':'0').join('')!==expected)
      return `Test ${n+1} failed: ${l.inputs.map((x,i)=>`${x}=${input[i]}`).join(', ')}.`;
  }
  return '';
}

function Workspace({lesson}:{lesson:L}){
  const [rungs,setRungs]=useState<Rung[]>(()=>load().programs[lesson.id]??[blankRung()]);
  const [inputs,setInputs]=useState(()=>bits(lesson.start??'0'.repeat(lesson.inputs.length)));
  const [state,setState]=useState(freshState);
  const [running,setRunning]=useState(false);
  const [overlay,setOverlay]=useState(false);
  const [message,setMessage]=useState('');
  const live=useRef(inputs);live.current=inputs;
  useEffect(()=>{
    if(!running)return;
    const id=setInterval(()=>setState(s=>scan(rungs,s,live.current,0.1)),100);
    return ()=>clearInterval(id);
  },[running,rungs]);
  const change=(r:Rung[])=>{setRungs(r);setRunning(false);setState(freshState());setMessage('');save(p=>{p.programs[lesson.id]=r});};
  const tags:Record<string,string>={},coils:Record<string,string>={};
  lesson.inputs.forEach((n,i)=>{tags['I'+i]=n});
  lesson.outputs.forEach((n,i)=>{tags['Q'+i]=n;coils['Q'+i]=n});
  if(lesson.timer){tags.T1='T1 done';coils.TON='Timer T1 (5 s)';}
  const submit=()=>{
    const fail=check(lesson,rungs);
    if(!fail)save(p=>{if(!p.done.includes(lesson.id))p.done.push(lesson.id)});
    setMessage(fail||'All tests passed. Well done!');
  };
  return <section className="grow stack">
    <div className="card"><h1>{lesson.id}. {lesson.title}</h1><p>{lesson.task}</p><details><summary>Show hint</summary><p>{lesson.hint}</p></details></div>
    <div className="row">
      <button className="btn g" onClick={()=>{setRunning(!running);setState(freshState())}}>{running?'Stop PLC':'Run'}</button>
      <button className="btn r" onClick={submit}>Check my work</button>
      <button className="btn" onClick={()=>setOverlay(!overlay)}>{overlay?'Side by side':'Float plant'}</button>
      <b role="status">{message}</b>
    </div>
    <div className={overlay?'overlay':'split'}>
      <div className="editor card"><h2>Ladder editor</h2><LadderEditor rungs={rungs} tags={tags} coils={coils} onChange={change}/></div>
      <VirtualPlant lesson={lesson} inputs={inputs} state={state} onToggle={t=>setInputs({...inputs,[t]:!inputs[t]})}/>
    </div>
  </section>;
}

export default function Lesson(){
  const {id}=useParams();
  const lesson=lessons.find(l=>l.id===id)??lessons[0];
  return <main className="page"><LessonMenu/><Workspace key={lesson.id} lesson={lesson}/></main>;
}
