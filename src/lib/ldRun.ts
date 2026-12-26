// Runs an OpenPLC ladder flow (React Flow graph). Contacts, coils and branches only.
export type LdFlow={rungs:{nodes:any[];edges:{source:string;target:string}[]}[]};
export type Memory=Record<string,boolean>;
export function ldScan(flow:LdFlow,prev:Memory,inputs:Memory):{memory:Memory;unsupported:string[]}{
  const m:Memory={...prev,...inputs},unsupported:string[]=[];
  for(const {nodes,edges} of flow.rungs){
    const out=new Map<string,boolean>(),todo=[...nodes];
    while(todo.length){
      const i=todo.findIndex(n=>edges.every(e=>e.target!==n.id||out.has(e.source)));
      if(i<0)break;
      const [n]=todo.splice(i,1),d=n.data,name:string=d.variable?.name??'';
      let p=n.type==='powerRail'?d.variant==='left'||edges.some(e=>e.target===n.id&&out.get(e.source)):edges.some(e=>e.target===n.id&&out.get(e.source));
      if(n.type==='contact'){
        const v=!!m[name],was=!!m['$'+n.id];m['$'+n.id]=v;
        p=p&&(d.variant==='negated'?!v:d.variant==='risingEdge'?v&&!was:d.variant==='fallingEdge'?!v&&was:v);
      }else if(n.type==='coil'&&name){
        if(d.variant==='set'){if(p)m[name]=true}else if(d.variant==='reset'){if(p)m[name]=false}
        else m[name]=d.variant==='negated'?!p:p;
      }else if(n.type==='block'){unsupported.push(d.variant?.name??'block');p=false;}
      out.set(n.id,p);
    }
  }
  return {memory:m,unsupported};
}
