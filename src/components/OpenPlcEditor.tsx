import {useEffect,useState} from 'react';
import {createOpenPLCStore} from '@root/frontend/store';
import {OpenPLCStoreProvider} from '@root/frontend/store/context';
import Ladder from '@root/frontend/components/_features/[workspace]/editor/graphical/ladder';
import {GraphicalEditorActiveProvider} from '@root/frontend/components/_features/[workspace]/editor/graphical/active-context';
import {LadderToolbox as Toolbox} from '@root/frontend/components/_organisms/workspace-activity-bar/ladder-toolbox';
import {PlatformProvider} from '@root/middleware/shared/providers/platform-context';
import {VariablesEditor} from '@root/frontend/components/_organisms/variables-editor';
import type {LdFlow} from '../lib/ldRun';
import '@xyflow/react/dist/style.css';
import '@root/backend/shared/styles/globals.css';
import '@root/frontend/components/_atoms/react-flow/style.css';

// No desktop back end in the browser: every platform call is a harmless no-op.
const noop:any=new Proxy(function(){},{get:(_,k)=>k==='then'?undefined:k===Symbol.toPrimitive?()=>'':noop,apply:()=>noop});
type Props={variables:{name:string;doc:string}[];saved?:LdFlow;onChange:(f:LdFlow)=>void};
export default function OpenPlcEditor({variables,saved,onChange}:Props){
  const [store]=useState(()=>{
    const s=createOpenPLCStore();
    s.getState().pouActions.create({type:'program',name:'main',language:'ld'});
    for(const v of variables)s.getState().projectActions.createVariable({scope:'local',associatedPou:'main',
      data:{name:v.name,class:'local',type:{definition:'base-type',value:'bool'},location:'',documentation:v.doc,debug:false}} as any);
    if(saved)s.getState().ladderFlowActions.addLadderFlow(saved as any);
    return s;
  });
  useEffect(()=>store.subscribe(s=>s.ladderFlows.find(f=>f.name==='main'),f=>{if(f)onChange(f as any)}),[store,onChange]);
  return <PlatformProvider ports={noop}><OpenPLCStoreProvider store={store}><GraphicalEditorActiveProvider pouName="main" isActive>
    <div className="ope-tags"><VariablesEditor name="main"/></div>
    <div className="ope"><aside><Toolbox/></aside><div><Ladder/></div></div>
  </GraphicalEditorActiveProvider></OpenPLCStoreProvider></PlatformProvider>;
}
