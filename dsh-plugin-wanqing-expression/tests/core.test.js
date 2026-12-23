import {test} from "node:test"; import assert from "node:assert/strict";
import {alignStyle,createGlossary,todayCraving,isWake,expressPermit,convertFaces} from "../lib/core.js";
test("句长对齐+谐音唤醒",()=>{assert.ok(alignStyle("主人我今天做了好多插件呀，你快看看好不好。").every(s=>s.length<=16));assert.ok(isWake("晚清在吗"));assert.ok(!isWake("今天天气好"));});
test("黑话先审后用+今日馋",()=>{const g=createGlossary();g.propose("白饭","主人的投喂");assert.equal(g.lookup("白饭"),null);g.approve("白饭");assert.equal(g.lookup("白饭"),"主人的投喂");assert.equal(todayCraving({美食:3,雪景:2,游戏:1}).length,2);});
test("表达许可+表情转换",()=>{assert.equal(expressPermit({scene:"comfort"}).sticker,false);assert.equal(convertFaces("好[开心]"),"好✨");});
