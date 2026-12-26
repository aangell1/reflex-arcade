const test = require('node:test');
const assert = require('node:assert/strict');
const {readFileSync} = require('node:fs');
const source = readFileSync(__dirname+'/index.html','utf8')
    .split('// ENGINE START')[1].split('// ENGINE END')[0];
const precision=Function(source+';return precision')();
test('bullseye tolerance, monotonic falloff and misses',()=>{
    assert.equal(precision(.1),100);
    assert.equal(precision(1.2),0);
    for(let i=0;i<100;i++) assert(precision(i/100)>=precision((i+1)/100));
});
