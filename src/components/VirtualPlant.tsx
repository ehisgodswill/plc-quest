import type {Lesson} from '../data/lessons';
import type {State} from '../lib/plc';
type Props={lesson:Lesson;inputs:Record<string,boolean>;state:State;onToggle:(tag:string)=>void};
export const tagName=(label:string)=>label.replace(/\W+/g,'_');
export default function VirtualPlant({lesson,inputs,state,onToggle}:Props){
  return <div className="plant card yellow"><h2>Virtual plant</h2>
    <div className="row">{lesson.inputs.map(n=>{const t=tagName(n);return <button key={t} className={`btn ${inputs[t]?'live':''}`} aria-pressed={inputs[t]} onClick={()=>onToggle(t)}>{n}: {inputs[t]?1:0}</button>})}</div>
    {lesson.outputs.map(n=>{const on=!!state.values[tagName(n)];return <span key={n} className={`machine ${on?'live':''}`}>{n}<br/>{on?'ON':'OFF'}</span>})}
  </div>;
}
