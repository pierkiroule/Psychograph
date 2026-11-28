import test from 'node:test';import assert from 'node:assert/strict';import {resample,manualMatches,mls,cleanGuides} from '../src/resonance.js';
test('equal arc length and endpoints',()=>{const p=resample([{x:0,y:0},{x:.2,y:0},{x:1,y:0}],5);assert.equal(p.length,5);for(let i=0;i<5;i++)assert.ok(Math.abs(p[i].x-i/4)<1e-9)});
test('paired and reversed lines',()=>{const lines=[{a:[{x:.2,y:.2},{x:.2,y:.8}],b:[{x:.4,y:.2},{x:.4,y:.8}]}];const a=manualMatches(lines),b=manualMatches(lines,true);assert.equal(a.length,24);assert.ok(Math.abs(a[0].dx+b[0].dx)<1e-9);assert.deepEqual(mls(.2,.2,a,0,.5),[.30000000000000004,.2])});
test('incomplete lines ignored',()=>assert.deepEqual(manualMatches([{a:[],b:[]}]),[]));
test('identity without matches',()=>{const [x,y]=mls(.31,.72,[],0,1);assert.ok(Math.abs(x-.31)<1e-9&&Math.abs(y-.72)<1e-9)});
test('invalid guide references removed',()=>assert.deepEqual(cleanGuides([{aId:'a',bId:'z',lines:[]}],new Set(['a','b'])),[]));
