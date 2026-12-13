const fs=require('node:fs');
const read=file=>fs.readFileSync('src/'+file,'utf8');
const fonts=['nunito','jetbrains-mono'].map(name=>{
  const license=fs.readFileSync('fonts/'+name+'-LICENSE.txt','utf8');
  const data=fs.readFileSync('fonts/'+name+'.woff2').toString('base64');
  return '/* '+license+' */\n@font-face{font-family:'+name+';src:url(data:font/woff2;base64,'+data+') format("woff2");font-weight:100 1000;font-display:swap}';
});
const script=['search.js','art.js','lesson.js','app.js'].map(read).join('\n');
const result=read('page.html').replace('/* STYLES */',()=>fonts.join('\n')+read('style.css')).replace('/* APP */',()=>script);
fs.writeFileSync('index.html',result);
