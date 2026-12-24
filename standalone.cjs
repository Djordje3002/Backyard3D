// Run with node standalone.cjs to build a portable copy that works without a server.
const fs=require('node:fs'),path=require('node:path');
const read=f=>fs.readFileSync(path.join(__dirname,f),'utf8');
const folder=path.join(__dirname,'images');
const pictures=Object.fromEntries(fs.readdirSync(folder).filter(f=>f.endsWith('.webp')).map(f=>[f,'data:image/webp;base64,'+fs.readFileSync(path.join(folder,f)).toString('base64')]));
const html=read('index.html')
 .replace(/<link rel="preload".*?>/,'')
 .replace(/<link rel="stylesheet" href="design\.css(?:\?[^"]*)?">/,()=>'<style>'+read('design.css').replace('background:url(images/grove.webp) center/100% 100%;','')+'</style>')
 .replace(/<script src="parts\.js(?:\?[^"]*)?"><\/script>/,()=>'<script>const imagesInline='+JSON.stringify(pictures)+';\n'+read('parts.js')+'</script>')
 .replace(/<script src="app\.js(?:\?[^"]*)?"><\/script>/,()=>'<script>'+read('app.js').replace("return 'images/'+name;","return imagesInline[name];")+'</script>');
fs.writeFileSync(path.join(__dirname,'Backyard3D.html'),html);
