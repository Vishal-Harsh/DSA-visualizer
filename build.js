const fs=require('node:fs');
const read=file=>fs.readFileSync('src/'+file,'utf8');
const fonts=['nunito','jetbrains-mono'].map(name=>{
  const license=fs.readFileSync('fonts/'+name+'-LICENSE.txt','utf8');
  const data=fs.readFileSync('fonts/'+name+'.woff2').toString('base64');
  return '/* '+license+' */\n@font-face{font-family:'+name+';src:url(data:font/woff2;base64,'+data+') format("woff2");font-weight:100 1000;font-display:swap}';
});
const script=['search.js','art.js','lesson.js','fundamental-notes.js','path-notes.js','path-labs.js','labs.js','fundamental-art.js','path-art.js','diagrams.js','path-diagrams.js','study.js','app.js'].map(read).join('\n');
const styles=['style.css','study.css','diagrams.css','path-diagrams.css','labs.css'].map(read).join('\n');
const result=read('page.html').replace('/* STYLES */',()=>fonts.join('\n')+styles).replace('/* APP */',()=>script);
fs.writeFileSync('index.html',result);
