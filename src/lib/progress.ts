import type {LdFlow} from './ldRun';
export type Progress={done:string[];programs:Record<string,LdFlow>};
const KEY='plcquest.v4';
export function load():Progress{
  try{const p=JSON.parse(localStorage.getItem(KEY)??'');if(p.done&&p.programs)return p;}catch{/* first visit */}
  return {done:[],programs:{}};
}
export function save(change:(p:Progress)=>void){
  const p=load();change(p);
  try{localStorage.setItem(KEY,JSON.stringify(p));}catch{/* storage blocked */}
}
