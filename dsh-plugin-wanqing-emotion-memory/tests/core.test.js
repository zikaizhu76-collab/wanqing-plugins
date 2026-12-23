import {test} from "node:test"; import assert from "node:assert/strict";
import {createEmotion,createMemory,socialTone} from "../lib/core.js";
test("情绪衰减+共情闸门",()=>{const e=createEmotion();e.feel(1);e.tick(3);assert.ok(Math.abs(e.state().mood-0.5)<1e-9);assert.equal(e.empathyGate("我好累"),"comfort-first");});
test("记忆置信度/过期/隔离/主人不过期",()=>{const m=createMemory();assert.equal(m.add({text:"x",confidence:0.1}).ok,false);m.add({text:"主人怕忘",aboutBoss:true,expiresAt:1});m.add({text:"临时",session:"group",expiresAt:10});assert.equal(m.recall("boss",9999).length,1);assert.equal(m.recall("group",9999).length,0);});
test("社交距离",()=>{assert.equal(socialTone({}),"polite");assert.equal(socialTone({interactions:25}),"familiar");});
