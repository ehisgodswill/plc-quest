/** step: [input bits, seconds to run, expected output bits] */
export type Step=[string,number,string];
export type Lesson={id:string;title:string;task:string;hint:string;inputs:string[];outputs:string[];start?:string;timer?:boolean;steps:Step[]};
export const lessons:Lesson[]=[
 {id:'1',title:'Switch on a lamp',task:'Turn the lamp on while the switch is on.',hint:'One normally open contact driving the lamp.',inputs:['Switch'],outputs:['Lamp'],steps:[['0',1,'0'],['1',1,'1'],['0',1,'0']]},
 {id:'2',title:'Two-button press',task:'Run the press only while both buttons are held. Real presses need certified safety hardware.',hint:'Put both contacts in one branch.',inputs:['Left','Right'],outputs:['Press'],steps:[['00',1,'0'],['10',1,'0'],['01',1,'0'],['11',1,'1'],['10',1,'0']]},
 {id:'3',title:'Motor start and stop',task:'Start runs the motor and it stays on after release. Stop is wired normally closed, so Stop OK reads 1 until pressed.',hint:'(Start OR Motor) AND Stop OK.',inputs:['Start','Stop OK'],outputs:['Motor'],start:'01',steps:[['01',1,'0'],['11',1,'1'],['01',1,'1'],['00',1,'0'],['01',1,'0'],['10',1,'0']]},
 {id:'4',title:'Delayed fan',task:'Start latches the pump. The fan follows 5 seconds later. Stop drops both.',hint:'Latch the pump, drive Timer T1 from it, then use T1 for the fan.',inputs:['Start','Stop OK'],outputs:['Pump','Fan'],start:'01',timer:true,steps:[['01',1,'00'],['11',1,'10'],['01',3,'10'],['01',2,'11'],['00',1,'00'],['01',1,'00']]},
];
