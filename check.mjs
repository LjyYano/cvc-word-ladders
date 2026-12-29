import { readFileSync } from 'node:fs'
import assert from 'node:assert/strict'
const source = readFileSync(new URL('ladders.js', import.meta.url), 'utf8')
const rows = JSON.parse(source.slice(source.indexOf('[')).replaceAll("'", '"'))
const guide = readFileSync(new URL('README.md', import.meta.url), 'utf8')
for(const [start,...steps] of rows){
 let last=start
 assert.equal(steps.length,3)
 assert.match(last,/^[a-z]{3}$/)
 assert.ok(guide.includes(steps.map(x=>x[0]).join(' → ')))
 for(const [word,clue] of steps){
  assert.match(word,/^[a-z]{3}$/)
  assert.equal([...word].filter((letter,i)=>last[i]!==letter).length,1)
  assert.ok(clue.length>3)
  last=word
 }
}
console.log(rows.length+' ladders checked')
