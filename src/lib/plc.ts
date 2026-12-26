export const TYPES=['BOOL','SINT','INT','DINT','REAL','STRING','TIMER','COUNTER'] as const;
export type Type=typeof TYPES[number];
export type Tag={name:string;type:Type;scope:'Input'|'Output'|'Internal';desc:string;initial:string;locked?:boolean};
export type Instr={op:string;args:string[]};
export type Rung={comment:string;branches:Instr[][];outputs:Instr[]};
export type Doc={rungs:Rung[];tags:Tag[]};
export type Value=boolean|number|string;
export type State={values:Record<string,Value>;fault:string};

const NUM:Type[]=['SINT','INT','DINT','REAL'],ANY:Type[]=[...NUM,'STRING','BOOL'];
type Arg={label:string;types:Type[];literal?:boolean};
const a=(label:string,types:Type[],literal=false):Arg=>({label,types,literal});
const bit=a('Bit',['BOOL']),dest=a('Dest',ANY),A=a('A',NUM,true),B=a('B',NUM,true),pre=a('Preset',NUM,true);
export const OPS:Record<string,{group:string;out?:boolean;name:string;args:Arg[]}>={};
const add=(group:string,out:boolean,op:string,name:string,...args:Arg[])=>{OPS[op]={group,out,name,args}};
add('Bit',false,'XIC','Examine if closed',bit);add('Bit',false,'XIO','Examine if open',bit);add('Bit',false,'ONS','One shot',a('Storage',['BOOL']));
add('Bit',true,'OTE','Output energise',bit);add('Bit',true,'OTL','Latch',bit);add('Bit',true,'OTU','Unlatch',bit);
for(const [op,n] of [['TON','On-delay (s)'],['TOF','Off-delay (s)'],['RTO','Retentive (s)']])add('Timer/Counter',true,op,n,a('Timer',['TIMER']),pre);
add('Timer/Counter',true,'CTU','Count up',a('Counter',['COUNTER']),pre);add('Timer/Counter',true,'CTD','Count down',a('Counter',['COUNTER']),pre);
add('Timer/Counter',true,'RES','Reset',a('Timer/Counter',['TIMER','COUNTER']));
for(const [op,n] of [['EQU','Equal'],['NEQ','Not equal']])add('Compare',false,op,n,a('A',ANY,true),a('B',ANY,true));
for(const [op,n] of [['GRT','Greater'],['GEQ','Greater or equal'],['LES','Less'],['LEQ','Less or equal']])add('Compare',false,op,n,A,B);
add('Move/Math',true,'MOV','Move',a('Source',ANY,true),dest);
for(const [op,n] of [['ADD','Add'],['SUB','Subtract'],['MUL','Multiply'],['DIV','Divide']])add('Move/Math',true,op,n,A,B,a('Dest',NUM));

export const blankRung=():Rung=>({comment:'',branches:[[]],outputs:[]});
export const members=(t:Tag)=>t.type==='TIMER'?['EN','DN','ACC']:t.type==='COUNTER'?['DN','ACC']:[];
const isLiteral=(s:string)=>/^(-?\d+(\.\d+)?|true|false|".*")$/.test(s);
function coerce(type:Type,v:Value):Value{
  if(type==='BOOL')return v===true||v==='true'||v==='1'||v===1;
  if(type==='STRING')return String(v).replace(/^"|"$/g,'');
  const n=Number(v)||0;
  if(type==='REAL')return n;
  const r=Math.round(n);
  return type==='SINT'?(r<<24)>>24:type==='INT'?(r<<16)>>16:r|0;
}
export function initState(tags:Tag[]):State{
  const values:Record<string,Value>={};
  for(const t of tags){
    if(t.type==='TIMER'||t.type==='COUNTER')for(const m of members(t))values[`${t.name}.${m}`]=m==='ACC'?0:false;
    else values[t.name]=coerce(t.type,t.initial);
  }
  return {values,fault:''};
}
export function scan(rungs:Rung[],tags:Tag[],prev:State,inputs:Record<string,boolean>,dt:number):State{
  const v={...prev.values,...inputs};let fault='';
  const read=(s:string):Value=>isLiteral(s)?(s[0]==='"'?s.slice(1,-1):s==='true'?true:s==='false'?false:Number(s)):v[s]??0;
  const write=(name:string,x:Value)=>{const t=tags.find(t=>t.name===name);if(t)v[name]=coerce(t.type,x)};
  const test=({op,args:[x,y]}:Instr,p:boolean)=>{
    if(op==='ONS'){const fire=p&&!v[x];v[x]=p;return fire;}
    const l=read(x),r=y===undefined?0:read(y);
    const ok=op==='XIC'?!!l:op==='XIO'?!l:op==='EQU'?l===r:op==='NEQ'?l!==r:op==='GRT'?l>r:op==='GEQ'?l>=r:op==='LES'?l<r:l<=r;
    return p&&ok;
  };
  rungs.forEach((rung,i)=>{
    const used=rung.branches.filter(b=>b.length);
    const on=used.map(b=>b.reduce((p,n)=>test(n,p),true)).some(Boolean)||!used.length;
    v['$rung'+i]=on;
    for(const {op,args:[x,y,z]} of rung.outputs){
      const acc=`${x}.ACC`,dn=`${x}.DN`,en=`${x}.EN`;
      if(op==='OTE')write(x,on);
      else if(op==='OTL'||op==='OTU'){if(on)write(x,op==='OTL');}
      else if(op==='TON'||op==='RTO'){
        v[en]=on;
        const t=on?Math.min(Number(read(y)),Number(v[acc])+dt):op==='RTO'?Number(v[acc]):0;
        v[acc]=t;v[dn]=(on||op==='RTO')&&t>=Number(read(y))-1e-6;
      }else if(op==='TOF'){
        v[en]=on;
        if(on){v[acc]=0;v[dn]=true;}
        else if(v[dn]){v[acc]=Math.min(Number(read(y)),Number(v[acc])+dt);v[dn]=Number(v[acc])<Number(read(y))-1e-6;}
      }else if(op==='CTU'||op==='CTD'){
        const last=`${x}.${op}`;
        if(on&&!v[last])v[acc]=Number(v[acc])+(op==='CTU'?1:-1);
        v[last]=on;v[dn]=Number(v[acc])>=Number(read(y));
      }else if(!on)continue;
      else if(op==='RES'){v[acc]=0;v[dn]=false;}
      else if(op==='MOV')write(y,read(x));
      else{
        const l=Number(read(x)),r=Number(read(y));
        if(op==='DIV'&&r===0)fault=`Divide by zero on rung ${i}`;
        else write(z,op==='ADD'?l+r:op==='SUB'?l-r:op==='MUL'?l*r:l/r);
      }
    }
  });
  return {values:v,fault};
}
export function validate({rungs,tags}:Doc):string[]{
  const errors:string[]=[],coils=new Set<string>();
  rungs.forEach((r,i)=>{
    for(const {op,args} of [...r.branches.flat(),...r.outputs]){
      OPS[op].args.forEach((d,k)=>{
        const s=args[k],[base,m]=s.split('.'),t=tags.find(t=>t.name===base);
        const type=m?(m==='ACC'?'REAL':'BOOL'):t?.type;
        if(d.literal&&isLiteral(s))return;
        if(!t||(m&&!members(t).includes(m)))errors.push(`Rung ${i}: ${op} ${d.label} "${s}" is not a tag`);
        else if(!d.types.includes(type!))errors.push(`Rung ${i}: ${op} cannot use ${type} for ${d.label}`);
      });
      if(op==='OTE'){if(coils.has(args[0]))errors.push(`Rung ${i}: duplicate OTE on ${args[0]}`);coils.add(args[0]);}
    }
  });
  return errors;
}
