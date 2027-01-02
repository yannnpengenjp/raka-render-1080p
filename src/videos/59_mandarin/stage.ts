import { V3, shotAt } from '../../engine/core/clock';
import { PersonP, seq } from '../../engine/chars/rig';
import type { CarP, MeterP, Things } from '../../engine/kits/downtown/street';
import type { CartP } from '../../engine/kits/grocery/store';
export const POT: V3 = [-1.7, 0.45, 7.85]; export const WADAH: V3 = [1.7, 0.45, 7.85];
const P=(who:string)=>(p:V3,o:Partial<PersonP>&{act?:any;expr?:any}):PersonP=>({who,p,...o} as PersonP);
const raka=P('raka'),rt=P('pakrtgaram'),ibu=P('ibutetangga');
export type Stage={people:PersonP[];carts:CartP[];extra:any[];cars:CarP[];meters:MeterP[];things:Things;clock:number;nStoryCars:number;fx:{title:string|null;cta:number;props:string[];motif:boolean}};
const NOFX={title:null as string|null,cta:0,props:[] as string[],motif:false};
export const stage=(f:number):Stage=>{ const {name,lf}=shotAt(f); const B={carts:[],extra:[],cars:[],meters:[],things:{},clock:9,nStoryCars:0};
  return {...B,people:[
    ibu([-1.55,0,7.52],{dir:-1,...seq(lf,[[0,'present','happy']]),talk:(lf>=12&&lf<64),gaze:[0,1.2,7.52]}),
    raka([0,0,7.52],{dir:-1,...seq(lf,[[0,'idle','neutral'],[70,'idle','worried'],[162,'present','surprised']]),talk:(lf>=162&&lf<240),gaze:[-1.55,1.2,7.52]}),
    rt([1.55,0,7.52],{dir:-1,...seq(lf,[[0,'proud','smirk']]),talk:(lf>=78&&lf<143),gaze:[0,1.2,7.52]})
  ],fx:NOFX};
};
