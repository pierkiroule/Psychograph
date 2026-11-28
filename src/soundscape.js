// Small, click-free procedural ambient graph; no convolver, worklet or external assets.
export class Soundscape{
 constructor(){this.ctx=null;this.closed=false;this.nodes=[];this.level=.35}
 async start(preset,volume=.35){const AC=window.AudioContext||window.webkitAudioContext;if(!AC)throw Error('Audio non disponible');const c=this.ctx=new AC();this.level=volume;this.master=c.createGain();this.master.gain.value=0;this.master.connect(c.destination);
 const envelope=c.createGain();envelope.gain.value=0;envelope.connect(this.master);
 const now=c.currentTime;const base=[174,196,160,146.83,220,164.81][preset]||174;
 const merge=c.createChannelMerger(2),bb=c.createGain();bb.gain.value=.09;merge.connect(bb);bb.connect(envelope);
 for(let i=0;i<2;i++){const o=c.createOscillator();o.frequency.value=base+(i?10:0);o.connect(merge,0,i);this.nodes.push({o,beat:i===1})}
 for(const [i,k] of [0.5,.75,1,1.5].entries()){const o=c.createOscillator(),g=c.createGain();o.type='sine';o.frequency.value=base*k;g.gain.value=[.065,.028,.014,.009][i];o.connect(g);g.connect(envelope);this.nodes.push({o,g,index:i})}
 const n=c.createBuffer(2,c.sampleRate*4,c.sampleRate);for(let ch=0;ch<2;ch++){const a=n.getChannelData(ch);let s=0;for(let i=0;i<a.length;i++){s=.96*s+.04*(Math.random()*2-1);a[i]=s*.7*Math.min(1,i/1024,(a.length-1-i)/1024)}}const noise=c.createBufferSource();noise.buffer=n;noise.loop=true;const filter=c.createBiquadFilter();filter.type='lowpass';filter.frequency.value=650;const g=c.createGain();g.gain.value=.27;noise.connect(filter);filter.connect(g);g.connect(envelope);this.nodes.push({o:noise,g,index:4});
 await c.resume();if(this.closed)return;const t=c.currentTime;envelope.gain.setValueAtTime(0,t);envelope.gain.linearRampToValueAtTime(1,t+4);envelope.gain.setValueAtTime(1,t+103);envelope.gain.linearRampToValueAtTime(0,t+120);filter.frequency.setValueAtTime(950,t);filter.frequency.exponentialRampToValueAtTime(230,t+100);this.volume(this.level);for(const {o,beat,g,index} of this.nodes){if(g){const initial=g.gain.value;g.gain.setValueAtTime(initial,t);g.gain.linearRampToValueAtTime(initial*(index===0?.85:.22),t+90);g.gain.linearRampToValueAtTime(initial*.08,t+113)}if(beat){o.frequency.setValueAtTime(base+10,t);o.frequency.linearRampToValueAtTime(base+6,t+88);o.frequency.linearRampToValueAtTime(base+6,t+120)}o.start(t);o.stop(t+120)}}
 volume(v){this.level=Math.max(0,Math.min(.65,v));if(this.ctx&&this.master)this.master.gain.setTargetAtTime(this.level,this.ctx.currentTime,.035)}
 stop(){if(this.closed)return;this.closed=true;const c=this.ctx;if(!c)return;try{this.master.disconnect();for(const {o} of this.nodes){try{o.stop()}catch{}}}finally{this.ctx=null;c.close().catch(()=>{})}}
}
