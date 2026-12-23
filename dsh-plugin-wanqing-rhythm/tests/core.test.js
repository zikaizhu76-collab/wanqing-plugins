import test from "node:test";import assert from "node:assert";
import {stateAt,pickTopic} from "../lib/core.js";
test("夜里安静",()=>{assert.equal(stateAt(2).proactive,false);assert.equal(stateAt(10).proactive,true);});
test("选题去重",()=>{assert.equal(pickTopic([{id:1,fun:1,relevance:1},{id:2,fun:0.5,relevance:0.5}],[1]).id,2);});
