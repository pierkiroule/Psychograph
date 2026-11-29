export const FORMATS=[['1:1',1],['4:3',4/3],['3:4',3/4],['16:9',16/9],['9:16',9/16]];
export const formatLabel=r=>FORMATS.find(([,v])=>Math.abs(v-r)<.001)?.[0]||'1:1';
export function cropRect(w,h,ratio,zoom=1){const z=Math.max(1,Math.min(5,Number(zoom)||1)),cw=Math.min(w,h*ratio)/z,ch=cw/ratio;return [(w-cw)/2,(h-ch)/2,cw,ch]}
