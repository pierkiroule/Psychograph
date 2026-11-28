import * as THREE from 'three';
// Ray-marched three-dimensional pigment density, lit by transmitted light.
const vertex=`varying vec2 uv0;void main(){uv0=uv;gl_Position=vec4(position.xy,0.,1.);}`;
const fragment=`
precision highp float;
varying vec2 uv0;
uniform vec2 resolution;
uniform float clock,stage,seed,style;
uniform vec3 pigment,pigment2;
float hash(vec3 p){p=fract(p*.1031);p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);}
float noise(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
return mix(mix(mix(hash(i),hash(i+vec3(1,0,0)),f.x),mix(hash(i+vec3(0,1,0)),hash(i+vec3(1,1,0)),f.x),f.y),mix(mix(hash(i+vec3(0,0,1)),hash(i+vec3(1,0,1)),f.x),mix(hash(i+vec3(0,1,1)),hash(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fb(vec3 p){float a=.55,s=0.;for(int i=0;i<4;i++){s+=a*noise(p);p=p*2.13+vec3(7.2,3.1,4.7);a*=.48;}return s;}
float density(vec3 p,float calm,float settle){
float t=clock; float k=seed*.13;
vec3 q=p;float radius=mix(1.45,.055,settle);
q/=radius;
q.x+=.32*sin(q.y*2.1+q.z*1.2+t*.22+k)*(1.-calm);
q.z+=.32*sin(q.y*1.8+q.x*2.5-t*.17)*(1.-calm);
q.y+=.12*sin(q.x*3.+t*.14);
vec3 w=vec3(noise(q*1.8+vec3(k,t*.08,3)),noise(q*1.8+vec3(7,k,0)),noise(q*1.8+vec3(0,5,k)))-.5;
q+=w*mix(.9,.22,calm);
float angle=atan(q.y,q.x);float rr=length(q.xy);
float petal=.2*sin(angle*3.+q.z*2.+k)+.12*sin(angle*5.-q.z*2.);
float envelope=1.-smoothstep(.42,1.04,length(q*vec3(1.,mix(.85,1.2,style),1.1))+petal*(1.-calm));
float f=fb(q*3.2+vec3(k,0,t*.035));
float ridge=1.-abs(2.*noise(q*6.5+vec3(k,0,0))-1.);
float strands=pow(ridge,3.)*.20;
float ink=smoothstep(.27,.65,f+strands);
return envelope*mix(ink,.75,calm*.6)*mix(2.7,5.5,settle);
}
void main(){
vec2 screen=uv0-.5;vec2 p=screen*resolution/min(resolution.x,resolution.y)*2.9;
float calm=smoothstep(12.,93.,stage),settle=smoothstep(72.,113.,stage);
vec3 bg=mix(vec3(.91,.925,.91),vec3(.965,.953,.925),smoothstep(0.,1.,uv0.y));
bg-=.055*dot(screen,screen);
vec3 ro=vec3(0,0,4.8),rd=normalize(vec3(p,-4.8));
float jitter=hash(vec3(gl_FragCoord.xy,seed));
vec3 sum=vec3(0);float trans=1.;
float stepSize=.115;
for(int i=0;i<38;i++){
float dist=2.65+(float(i)+jitter*.6)*stepSize;
vec3 x=ro+rd*dist;
float den=density(x,calm,settle);
if(den>.007){
float edge=density(x+vec3(-.09,.12,.06),calm,settle);
float lit=clamp(.53+(den-edge)*1.7,0.,1.);
vec3 col=mix(pigment,pigment2,clamp(lit*.72+.28*noise(x*3.+seed),0.,1.));
col=mix(col,bg,lit*.36);
float alpha=1.-exp(-den*stepSize*2.3);
sum+=trans*col*alpha;trans*=1.-alpha;
if(trans<.015)break;
}}
vec3 color=sum+bg*trans;
float dotMask=1.-smoothstep(.010,.021,length(p));
color=mix(color,pigment,dotMask*smoothstep(105.,114.,stage));
color+=(hash(vec3(gl_FragCoord.xy,seed+5.))-.5)*.019;
gl_FragColor=vec4(clamp(color,0.,1.),1.);
}`;
const palettes=[[[.10,.23,.27],[.43,.58,.57]],[[.27,.20,.30],[.62,.51,.61]],[[.09,.25,.37],[.38,.62,.70]],[[.27,.22,.18],[.64,.54,.42]],[[.36,.20,.18],[.78,.55,.42]],[[.15,.29,.23],[.48,.63,.48]]];
export class Psychograph{
 constructor(canvas){this.canvas=canvas;this.renderer=new THREE.WebGLRenderer({canvas,antialias:false,powerPreference:'high-performance'});this.renderer.setPixelRatio(1);this.scene=new THREE.Scene();this.camera=new THREE.Camera();this.res=540;this.index=0;this.elapsed=0;this.last=performance.now();this.frames=0;this.sum=0;this.stage=0;this.u={resolution:{value:new THREE.Vector2(540,540)},clock:{value:0},stage:{value:0},seed:{value:Math.random()*90},style:{value:0},pigment:{value:new THREE.Vector3(...palettes[0][0])},pigment2:{value:new THREE.Vector3(...palettes[0][1])}};this.mat=new THREE.ShaderMaterial({vertexShader:vertex,fragmentShader:fragment,uniforms:this.u,depthTest:false,depthWrite:false});this.mesh=new THREE.Mesh(new THREE.PlaneGeometry(2,2),this.mat);this.mesh.frustumCulled=false;this.scene.add(this.mesh);this.fit(canvas.clientWidth||540,canvas.clientHeight||540);this.renderer.setAnimationLoop(t=>this.frame(t))}
 fit(w,h){const k=Math.min(1,this.res/Math.max(w,h));w=Math.max(1,Math.round(w*k));h=Math.max(1,Math.round(h*k));this.renderer.setSize(w,h,false);this.u.resolution.value.set(w,h)}
 setMoods(ids){const map={'2,9':0,'7,2':1,'0,4':2,'3,11':3,'7,10':4,'5,4':5};this.index=map[ids.join(',')]??0;this.u.style.value=this.index/5;this.u.pigment.value.fromArray(palettes[this.index][0]);this.u.pigment2.value.fromArray(palettes[this.index][1]);this.variation()}
 variation(){this.u.seed.value=Math.random()*90}
 setIntensity(){}
 setSession(t,active=true){this.stage=active?t:0;this.u.stage.value=this.stage}
 frame(now){const dt=Math.max(0,(now-this.last)/1000);this.last=now;this.elapsed+=Math.min(dt,.08)*(.18+.82*(1-THREE.MathUtils.smoothstep(this.stage,12,93)));this.u.clock.value=this.elapsed;this.renderer.render(this.scene,this.camera);this.frames++;this.sum+=dt;if(this.frames%75===0){if(this.sum/75>.055&&this.res>320){this.res=Math.max(320,Math.round(this.res*.8));this.fit(this.canvas.clientWidth,this.canvas.clientHeight)}this.sum=0}}
 dispose(){this.renderer.setAnimationLoop(null);this.mesh.geometry.dispose();this.mat.dispose();this.renderer.dispose()}
}
