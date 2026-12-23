import {test} from "node:test"; import assert from "node:assert/strict";
import {createDiary} from "../lib/core.js";
test("记事本记/划掉/未完清单",()=>{const d=createDiary();d.note("补插件");d.note("领积分");assert.equal(d.openNotes().length,2);d.done("领积分");assert.deepEqual(d.openNotes().map(n=>n.text),["补插件"]);});
test("牵挂到期只提醒一次",()=>{const d=createDiary();d.care("主人","早点休息",1000);assert.equal(d.dueCares(999).length,0);assert.equal(d.dueCares(1000).length,1);assert.equal(d.dueCares(2000).length,0);});
