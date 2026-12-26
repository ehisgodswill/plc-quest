import {blankRung,type Rung} from '../lib/plc';
type Props={rungs:Rung[];tags:Record<string,string>;coils:Record<string,string>;onChange:(r:Rung[])=>void};
export default function LadderEditor({rungs,tags,coils,onChange}:Props){
  const edit=(fn:(r:Rung[])=>void)=>{const next=structuredClone(rungs);fn(next);onChange(next);};
  const options=(o:Record<string,string>)=>Object.entries(o).map(([k,v])=><option key={k} value={k}>{v}</option>);
  return <>
    <p>A row is AND; extra branches are OR. Tap a contact to toggle NO/NC.</p>
    {rungs.map((r,i)=><div className="rung" key={i}>
      {r.branches.map((b,j)=><div className="row branch" key={j}>{j>0&&<b>OR</b>}
        {b.map((c,k)=><span key={k}>
          <button className="btn" onClick={()=>edit(n=>{n[i].branches[j][k].nc=!c.nc})}>{c.nc?'|/|':'| |'} {tags[c.tag]}</button>
          <button className="btn" aria-label={`Remove ${tags[c.tag]}`} onClick={()=>edit(n=>{n[i].branches[j].splice(k,1)})}>×</button>
        </span>)}
        <select aria-label="Add contact" value="" onChange={e=>edit(n=>{n[i].branches[j].push({tag:e.target.value,nc:false})})}><option value="">+ Contact</option>{options(tags)}</select>
      </div>)}
      <div className="row"><b>drives</b>
        <select aria-label="Output" value={r.out} onChange={e=>edit(n=>{n[i].out=e.target.value})}><option value="">Choose output</option>{options(coils)}</select>
        <button className="btn" onClick={()=>edit(n=>{n[i].branches.push([])})}>Add branch</button>
        <button className="btn" onClick={()=>edit(n=>{n.splice(i,1)})}>Delete rung</button>
      </div>
    </div>)}
    <button className="btn y" onClick={()=>edit(n=>{n.push(blankRung())})}>Add rung</button>
  </>;
}
