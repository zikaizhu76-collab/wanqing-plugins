import test from "node:test";import assert from "node:assert";
import {similarity,recall} from "../lib/core.js";
test("意思相近分更高",()=>{assert.ok(similarity("老大喜欢吃火锅","他最爱火锅了")>similarity("老大喜欢吃火锅","今天天气晴朗"));});
test("召回排序",()=>{const r=recall("火锅",[{text:"老大爱吃火锅",importance:1},{text:"无关内容xyz",importance:0}]);assert.equal(r[0].text,"老大爱吃火锅");});
