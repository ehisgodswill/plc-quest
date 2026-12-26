import type {Lesson} from '../data/lessons';
import {PRESET,type State} from '../lib/plc';
type Props={lesson:Lesson;inputs:Record<string,boolean>;state:State;onToggle:(tag:string)=>void};
export default function VirtualPlant({lesson,inputs,state,onToggle}:Props){
  return <div className="plant card yellow"><h2>Virtual plant</h2>
    <div className="row">{lesson.inputs.map((n,i)=><button key={n} className={`btn ${inputs['I'+i]?'live':''}`} aria-pressed={inputs['I'+i]} onClick={()=>onToggle('I'+i)}>{n}: {inputs['I'+i]?1:0}</button>)}</div>
    {lesson.outputs.map((n,i)=><span key={n} className={`machine ${state.outputs['Q'+i]?'live':''}`}>{n}<br/>{state.outputs['Q'+i]?'ON':'OFF'}</span>)}
    {lesson.timer&&<p>T1: {state.elapsed.toFixed(1)} / {PRESET} s</p>}
  </div>;
}
