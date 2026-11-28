import test from 'node:test';import assert from 'node:assert/strict';import {lab,rgb,mixLab} from '../src/chroma.js';
test('OKLab round trip',()=>{for(const p of [[1,0,0],[0,.4,.9],[.2,.3,.4],[1,1,1]])assert.ok(rgb(lab(p)).every((v,i)=>Math.abs(v-p[i])<.00001))});
test('exact endpoints',()=>{const a=lab([.8,.2,.1]),b=lab([.1,.3,.8]);assert.deepEqual(mixLab(a,b,0),a);assert.deepEqual(mixLab(a,b,1),b)});
test('finite chromatic path and gamut',()=>{const a=lab([1,.3,0]),b=lab([0,.4,1]);for(let i=1;i<20;i++){const p=rgb(mixLab(a,b,i/20));assert.ok(p.every(v=>Number.isFinite(v)&&v>=-.001&&v<=1.001))}});
