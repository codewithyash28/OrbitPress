const assert=require('node:assert/strict')
const html=require('node:fs').readFileSync(__dirname+'/index.html','utf8')
const scripts=[...html.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g)]
assert.equal(scripts.length,2)
new Function(scripts[1][1])
const art=new Function(scripts[0][1]+';return artwork')()
for(const layers of [1,30,64])for(const theme of [0,1,2]){
 const options={lobes:14,twist:9,layers,phase:360,theme}
 const s=art(options)
 assert.equal(art(options),s)
 assert.equal(s.split('<path ').length-1,layers)
 assert.doesNotMatch(s,/NaN|Infinity|undefined/)
 const points=[...s.matchAll(/[ML](-?[\d.]+),(-?[\d.]+)/g)]
 assert.equal(points.length,layers*480)
 assert.ok(points.every(([,x,y])=>x>=0&&x<=800&&y>=0&&y<=800))
 for(const phase of [-1,361,1.2,NaN])assert.throws(()=>art({...options,phase}),RangeError)
}
console.log('Passed 9 designs and 36 invalid input checks')

