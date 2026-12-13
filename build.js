const fs=require('node:fs');
const read=file=>fs.readFileSync('src/'+file,'utf8');
const fonts=['nunito','jetbrains-mono'].map(name=>{
  const license=fs.readFileSync('fonts/'+name+'-LICENSE.txt','utf8');
  const data=fs.readFileSync('fonts/'+name+'.woff2').toString('base64');
  return '/* '+license+' */\n@font-face{font-family:'+name+';src:url(data:font/woff2;base64,'+data+') format("woff2");font-weight:100 1000;font-display:swap}';
});
const script=['search.js','art.js','lesson.js','fundamental-notes.js','path-notes.js','path-labs.js','digit-notes.js','digit-labs.js','digit-art.js','digit-diagrams.js','array-notes.js','array-labs.js','array-art.js','array-diagrams.js','labs.js','pattern-notes.js','patterns.js','pattern-art.js','pattern-diagrams.js','fundamental-art.js','path-art.js','diagrams.js','path-diagrams.js','early-python.js','language.js','python-study.js','study.js','sheet.js','catalog.js','notebook.js','guides-a.js','guides-b.js','guide-python.js','guides.js','java-steps.js','workshop.js','story-world.js','node-map.js','memory-shapes.js','sequence-stage.js','digit-stage.js','search-stage.js','stage-layouts.js','workshop-diagrams.js'].map(read).concat(require('./compiler/chapters.js').embed(require('./compiler/chapters.js').compile()),read('app.js')).join('\n');
const styles=['style.css','study.css','diagrams.css','path-diagrams.css','digit-diagrams.css','array-diagrams.css','pattern-diagrams.css','labs.css','catalog.css','notebook.css','guides.css','workshop.css','language.css'].map(read).join('\n');
const result=read('page.html').replace('/* STYLES */',()=>fonts.join('\n')+styles).replace('/* APP */',()=>script);
fs.writeFileSync('index.html',result);
