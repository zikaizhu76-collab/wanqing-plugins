import test from "node:test";import assert from "node:assert";
import {decide,batch} from "../lib/core.js";
test("点名必回刷屏闭嘴",()=>{assert.equal(decide({mentioned:true}).action,"reply");assert.equal(decide({msgsInLastMinute:30}).action,"silent");});
test("冷场救场",()=>{assert.equal(decide({secondsSinceLastMsg:900,topicMatch:0.9}).action,"revive");assert.equal(batch([1,2,3,4,5,6]).length,5);});
