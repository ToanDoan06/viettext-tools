import test from 'node:test';import assert from 'node:assert/strict';import {strip,clean,unique,slug,stats} from '../tools.mjs';
test('Vietnamese accents',()=>assert.equal(strip('Tiếng Việt Đẹp'),'Tieng Viet Dep'));
test('decomposed accents',()=>assert.equal(strip('a\u0301'),'a'));
test('whitespace',()=>assert.equal(clean('  a   b \r\n c  '),'a b\nc'));
test('duplicate lines',()=>assert.equal(unique('a\r\nb\r\na'),'a\nb'));
test('slug',()=>assert.equal(slug('Đẹp, tiếng Việt!'),'dep-tieng-viet'));
test('empty stats',()=>assert.deepEqual(stats(''),{characters:0,words:0,lines:0}));
test('unicode stats',()=>assert.deepEqual(stats('😀 a'),{characters:3,words:2,lines:1}));
