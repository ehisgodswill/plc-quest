import {useCallback,useEffect,useRef,useState} from 'react';
import {useParams} from 'react-router-dom';
import LessonMenu from '../components/LessonMenu';
import OpenPlcEditor from '../components/OpenPlcEditor';
import VirtualPlant,{tagName} from '../components/VirtualPlant';
import {lessons,type Lesson as L} from '../data/lessons';
import {ldScan,type LdFlow,type Memory} from '../lib/ldRun';
import {load,save} from '../lib/progress';

const bits=(l:L,s:string)=>Object.fromEntries(l.inputs.map((n,i)=>[tagName(n),s[i]==='1']));

function check(l:L,flow:LdFlow){
  let m:Memory={};
  for(const [n,[input,secs,expected]] of l.steps.entries()){
    for(let t=0;t<secs*10;t++){const r=ldScan(flow,m,bits(l,input));m=r.memory;if(r.unsupported.length)return `${r.unsupported[0]} blocks cannot be simulated yet.`;}
    if(l.outputs.map(o=>m[tagName(o)]?'1':'0').join('')!==expected)
      return `Test ${n+1} failed: ${l.inputs.map((x,i)=>`${x}=${input[i]}`).join(', ')}.`;
  }
  return '';
}

function Workspace({lesson}:{lesson:L}){
  const [saved]=useState(()=>load().programs[lesson.id]);
  const flow=useRef<LdFlow>(saved??{rungs:[]});
  const [inputs,setInputs]=useState(()=>bits(lesson,lesson.start??''));
  const [memory,setMemory]=useState<Memory>({});
  const [running,setRunning]=useState(false);
  const [message,setMessage]=useState('');
  const [overlay,setOverlay]=useState(false);
  const live=useRef(inputs);live.current=inputs;
  useEffect(()=>{
    if(!running)return;
    const id=setInterval(()=>setMemory(m=>ldScan(flow.current,m,live.current).memory),100);
    return ()=>clearInterval(id);
  },[running]);
  const change=useCallback((f:LdFlow)=>{flow.current=f;save(p=>{p.programs[lesson.id]=f})},[lesson.id]);
  const variables=[...lesson.inputs,...lesson.outputs].map(n=>({name:tagName(n),doc:n}));
  const submit=()=>{
    const fail=check(lesson,flow.current);
    if(!fail)save(p=>{if(!p.done.includes(lesson.id))p.done.push(lesson.id)});
    setMessage(fail||'All tests passed. Well done!');
  };
  return <section className="grow stack">
    <div className="card"><h1>{lesson.id}. {lesson.title}</h1><p>{lesson.task}</p><details><summary>Show hint</summary><p>{lesson.hint}</p></details>
      <p>Tags: {variables.map(v=>v.name).join(', ')}</p></div>
    <div className="row">
      <button className="btn g" onClick={()=>{setRunning(!running);setMemory({})}}>{running?'Stop PLC':'Run'}</button>
      <button className="btn r" onClick={submit}>Check my work</button>
      <button className="btn" onClick={()=>setOverlay(!overlay)}>{overlay?'Side by side':'Float plant'}</button>
      <b role="status">{message}</b>
    </div>
    <div className={overlay?'overlay':'split'}>
    <div className="editor card"><OpenPlcEditor variables={variables} saved={saved} onChange={change}/></div>
    <VirtualPlant lesson={lesson} inputs={inputs} state={{values:memory,fault:''}} onToggle={t=>setInputs({...inputs,[t]:!inputs[t]})}/>
    </div>
  </section>;
}

export default function Lesson(){
  const {id}=useParams();
  const lesson=lessons.find(l=>l.id===id)??lessons[0];
  return <main className="page"><LessonMenu/><Workspace key={lesson.id} lesson={lesson}/></main>;
}
