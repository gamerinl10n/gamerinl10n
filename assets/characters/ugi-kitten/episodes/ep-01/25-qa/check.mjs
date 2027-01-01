import {readFileSync, mkdirSync, copyFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
import {fileURLToPath} from 'node:url'
import {join} from 'node:path'
const root=fileURLToPath(new URL('../', import.meta.url))
const read=p=>readFileSync(join(root,p))
const sha=b=>createHash('sha1').update('blob '+b.length+'\0').update(b).digest('hex')
const size=(b,w,h)=>b.readUInt32BE(0)===0x89504e47 && b.readUInt32BE(16)===w && b.readUInt32BE(20)===h
const rows=JSON.parse(read('25-qa/evidence.json')).map(r=>{
 const no=String(r.page).padStart(2,'0'), png=read('25-review/'+no+'.png'), src=read('25-vector/'+no+'.svg'), proof=read('25-qa/'+no+'.png'), base=read(r.page===5?'11-redraw/05.png':'23-release/'+no+'.png')
 const s=src.toString()
 return {...r, raster:/<image\b/i.test(s), checksumOK:sha(png)===r.png && sha(src)===r.svg && sha(base)===r.base && (r.page!==5 || (r.png==='803d47ce086b9e275cd345f7319d63515ac0b706' && r.svg==='c08faabdb51c604fac2a3ee9516f250815711e95')), structureOK:s.includes('data-layer="paint"') && s.includes('data-layer="ink"') && s.includes('</svg>') && (!s.includes('<image') || s.includes(base.toString('base64'))), dimensionsOK:size(png,1080,1350),proofOK:sha(proof)===r.proof && size(proof,732,332)}
})
function gate(rows) {
  const errors = []
  if (!Array.isArray(rows) || rows.length !== 16) return ['page count']
  for (let i=1;i<=16;i++) {
    const r=rows[i-1], fail = msg => errors.push(i+' '+msg)
    if (!r || r.page!==i) {fail('sequence'); continue}
    if (r.kind!==(i===5?'original-05':'manual-vector') || r.trace!==false || r.raster!==false) fail('method')
    if (!r.checksumOK || !r.structureOK || !r.dimensionsOK || !r.proofOK) fail('asset')
    if (r.outside!==0 || !Number.isInteger(r.changed) || (i===5?r.changed!==0:r.changed<=0)) fail('bounds')
    if (r.review!=='pass' || r.proportions!==true || r.expression!==true || !r.notes?.trim()) fail('review')
  }
  return errors
}
const issues=gate(rows)
if(issues.length){console.error('HOLD',issues);process.exit(1)}
if(process.argv.includes('--export')){
 const target=join(root,'25-release')
 mkdirSync(target)
 for(const r of rows){
  const name=String(r.page).padStart(2,'0')+'.png'
  copyFileSync(join(root,'25-review',name),join(target,name))
 }
}
console.log('PASS')
