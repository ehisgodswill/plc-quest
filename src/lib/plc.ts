export type Contact={tag:string;nc:boolean};
export type Rung={branches:Contact[][];out:string};
export type State={outputs:Record<string,boolean>;elapsed:number;done:boolean};
export const freshState=():State=>({outputs:{},elapsed:0,done:false});
export const blankRung=():Rung=>({branches:[[]],out:''});
export const PRESET=5;

/** One scan: rungs solve top to bottom. T1 is the timer done bit. */
export function scan(program:Rung[],prev:State,inputs:Record<string,boolean>,dt:number):State{
  const s:State={...prev,outputs:{...prev.outputs}};
  let timed=false;
  for(const rung of program){
    if(!rung.out||!rung.branches.some(b=>b.length))continue;
    const power=rung.branches.some(b=>b.length>0&&b.every(c=>{
      const v=c.tag==='T1'?s.done:!!(inputs[c.tag]??s.outputs[c.tag]);
      return v!==c.nc;
    }));
    if(rung.out==='TON'){
      timed=true;
      s.elapsed=power?Math.min(PRESET,s.elapsed+dt):0;
      s.done=s.elapsed>=PRESET-1e-6;
    }else s.outputs[rung.out]=power;
  }
  if(!timed){s.elapsed=0;s.done=false;}
  return s;
}
