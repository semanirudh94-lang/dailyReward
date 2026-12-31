import {test} from 'node:test';
import assert from 'node:assert/strict';
import {INITIAL,QUIZZES,DEMO_ADS,completeTask,convertPoints} from '../src/model.js';
test('daily completion credits once',()=>{const start=structuredClone(INITIAL); const a=completeTask(start,'welcome','2026-12-31'); assert.equal(a.points,100);assert.equal(completeTask(a,'welcome','2026-12-31'),a);assert.equal(completeTask(a,'welcome','2027-01-01').points,200)});
test('invalid tasks do not credit',()=>assert.equal(completeTask(INITIAL,'fake'),INITIAL));
test('conversion requires minimum and sufficient points',()=>{const s={...INITIAL,points:50000}; assert.equal(convertPoints(s,49990),s);assert.equal(convertPoints(s,50010),s);assert.equal(convertPoints(s,50000).og,5000);assert.equal(convertPoints(s,50000).points,0)});
test('only login, quiz and ad activities may credit points',()=>{const s={...INITIAL,tasks:[...INITIAL.tasks,{id:'bonus',name:'Unsupported',type:'bonus',points:1000}]};assert.equal(completeTask(s,'bonus'),s);assert.equal(completeTask(s,'campaign2','2026-12-31').points,20);assert.equal(completeTask(s,'quiz2','2026-12-31').points,20);});
test('ad can only credit once each day',()=>{const s=completeTask(INITIAL,'campaign','2026-12-31');assert.equal(completeTask(s,'campaign','2026-12-31'),s);});

test('daily default activity counts and total are exact',()=>{assert.equal(INITIAL.tasks.filter(t=>t.type==='ad').length,32);assert.equal(INITIAL.tasks.filter(t=>t.type==='quiz').length,10);assert.equal(INITIAL.tasks.filter(t=>t.type==='login').length,1);assert.equal(INITIAL.tasks.reduce((s,t)=>s+t.points,0),940);});
test('daily bonus credits exactly once after all activities',()=>{let s=structuredClone(INITIAL);const date='2026-12-31';for(const t of INITIAL.tasks.slice(0,-1))s=completeTask(s,t.id,date);assert.equal(s.points,920);assert.equal(s.completed.bonus,undefined);s=completeTask(s,INITIAL.tasks.at(-1).id,date);assert.equal(s.points,990);assert.equal(s.completed.bonus,date);assert.equal(completeTask(s,INITIAL.tasks.at(-1).id,date),s);assert.equal(s.history.filter(x=>x.name==='Daily completion bonus').length,1);});

test('all ten quizzes have one matching correct option and all sample ads have content',()=>{for(const task of INITIAL.tasks.filter(t=>t.type==='quiz')){const quiz=QUIZZES[task.id];assert.ok(quiz?.question);assert.equal(quiz.answers.filter(answer=>answer===quiz.correct).length,1)}for(const task of INITIAL.tasks.filter(t=>t.type==='ad')){assert.ok(DEMO_ADS[task.id]?.tag);assert.ok(DEMO_ADS[task.id]?.copy)}});
