import type {Rung} from './plc';
export type Progress={done:string[];programs:Record<string,Rung[]>};
const KEY='plcquest.v1';
// Guest storage. Add a cloud version of load/save when accounts are connected.
export function load():Progress{
  try{const p=JSON.parse(localStorage.getItem(KEY)??'');if(p.done&&p.programs)return p;}catch{/* first visit */}
  return {done:[],programs:{}};
}
export function save(change:(p:Progress)=>void){
  const p=load();change(p);
  try{localStorage.setItem(KEY,JSON.stringify(p));}catch{/* storage blocked */}
}
