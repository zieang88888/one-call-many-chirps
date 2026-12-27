// 一呼百啾 · 公开节选。棋盘最多 30 个格子，每一位代表一格。
// 本例用 1 表示格子上有小鸟。索引从左上角开始，先向右，再向下。
'use strict'
function pop(n) {
  let k=0
  for(;n;n&=n-1) k++
  return k
}
const first = n => 31 - Math.clz32(n & -n)
function indices(n){
  const out=[]
  for(;n;n&=n-1) out.push(first(n))
  return out
}

// 独立示例。首关的三行六列中，五只柠檬啾排成十字。
const assert = require('node:assert/strict')
const cells = [2, 7, 8, 9, 14]
const yellow = cells.reduce((mask, i) => mask | (1 << i), 0)
const all = (1 << 18) - 1
const after = all & ~yellow
console.log('飞走的小鸟（行、列）', indices(yellow).map(i => [1 + Math.floor(i/6), 1 + i%6]))
console.log('剩余', pop(after), '只')
assert.equal(pop(after), 13)
assert.deepEqual(indices(yellow), cells)
