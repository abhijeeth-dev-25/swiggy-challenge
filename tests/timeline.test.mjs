import {test} from 'node:test';
import assert from 'node:assert/strict';
import {scenes,offsets,duration,atTime,sceneTime} from '../src/timeline/scenes.mjs';
test('ten unique screens cover both journeys',()=>{assert.equal(new Set(scenes.map(s=>s.id)).size,10);assert.deepEqual([...new Set(scenes.map(s=>s.flow))],['Food','Dineout']);});
test('timeline clamps and seeks exact boundaries',()=>{assert.equal(atTime(-1),0);assert.equal(atTime(0),0);offsets.slice(0,-1).forEach((ms,i)=>assert.equal(atTime(ms),i));assert.equal(atTime(duration+1),9);assert.equal(sceneTime(duration,9),scenes[9].duration)});
