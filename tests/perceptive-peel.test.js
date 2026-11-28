import test from 'node:test';import assert from 'node:assert/strict';import {nextMode,compare} from '../src/perceptive-peel.js';
test('one-button cycle',()=>{let m='off';assert.deepEqual(Array.from({length:4},()=>m=nextMode(m)),['edge','color','matter','off'])});
const cell={n:16,valid:16,L:.5,A:.1,B:.04,energy:22,detail:12,hist:[1,0,0,0,0,0,0,0]};
test('identical features resonate across modes',()=>{for(const mode of ['edge','color','matter'])assert.equal(compare([cell],[cell],mode)[0],1)});
test('different orientations and blank areas do not resonate',()=>{assert.equal(compare([cell],[{...cell,hist:[0,1,0,0,0,0,0,0]}],'edge')[0],0);assert.equal(compare([{...cell,valid:0}],[cell],'color')[0],0)});
