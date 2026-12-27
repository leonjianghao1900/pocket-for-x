import fs from 'node:fs'
import {execFileSync} from 'node:child_process'
import {Data,Resource,NtExecutable,NtExecutableResource} from 'resedit'
function wrap(k,data){let h=Buffer.alloc(8);h.write(k);h.writeUInt32BE(data.length+8,4);return Buffer.concat([h,data])}
const chunks=[],icons=[]
for(const [n,k] of Object.entries({16:'icp4',32:'icp5',48:null,64:'icp6',128:'ic07',256:'ic08',512:'ic09',1024:'ic10'})){
execFileSync('sips',['-Z',n,process.argv[2],'--out','size.png'])
const b=fs.readFileSync('size.png')
if(k)chunks.push(wrap(k,b))
if(n<=256)icons.push(new Data.RawIconItem(b,+n,+n,32))
}
if(process.argv.includes('--mac'))fs.writeFileSync('icon.icns',wrap('icns',Buffer.concat(chunks)))
if(process.argv.includes("--mac"))process.exit()
const path='win32-x64/Pocket for X.exe'
const exe=NtExecutable.from(fs.readFileSync(path),{ignoreCert:true})
const res=NtExecutableResource.from(exe), G=Resource.IconGroupEntry
for(const g of G.fromEntries(res.entries))G.replaceIconsForResource(res.entries,g.id,g.lang,icons)
res.outputResource(exe)
const out=Buffer.from(exe.generate())
const check=NtExecutableResource.from(NtExecutable.from(out)).entries
const images=G.fromEntries(check)[0].getIconItemsFromEntries(check)
if(images.length!==icons.length||images.some((i,j)=>!Buffer.from(i.bin).equals(Buffer.from(icons[j].bin))))throw Error('icon mismatch')
fs.writeFileSync(path,out)
