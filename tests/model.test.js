import {test} from 'node:test';
import assert from 'node:assert/strict';
import {INITIAL,completeTask,convertPoints} from '../src/model.js';
test('daily completion credits once',()=>{const start=structuredClone(INITIAL); const a=completeTask(start,'welcome','2026-12-31'); assert.equal(a.points,100);assert.equal(completeTask(a,'welcome','2026-12-31'),a);assert.equal(completeTask(a,'welcome','2027-01-01').points,200)});
test('invalid tasks do not credit',()=>assert.equal(completeTask(INITIAL,'fake'),INITIAL));
test('conversion requires minimum and sufficient points',()=>{const s={...INITIAL,points:50000}; assert.equal(convertPoints(s,49990),s);assert.equal(convertPoints(s,50010),s);assert.equal(convertPoints(s,50000).og,5000);assert.equal(convertPoints(s,50000).points,0)});
