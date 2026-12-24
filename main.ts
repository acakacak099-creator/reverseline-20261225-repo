import fs from 'node:fs'
const name = fs.readdirSync(process.env.MAKEFUN_INPUT_DIR)[0]
const text = fs.readFileSync(process.env.MAKEFUN_INPUT_DIR + '/' + name, 'utf8')
const lines = text.split('\n')
if (!text || text.endsWith('\n')) lines.pop()
let answer = ''
for (const line of lines) answer += [...line].reverse().join('') + '\n'
fs.writeFileSync(process.env.MAKEFUN_OUTPUT_DIR + '/' + name.slice(0, -3) + '.out', answer)
