const http=require('node:http');
const fs=require('node:fs');
const files={'/':'index.html','/index.html':'index.html','/tests/browser.html':'tests/browser.html'};
http.createServer((req,res)=>{
  const file=Object.hasOwn(files,req.url)?files[req.url]:null;
  if(file && fs.existsSync(file)) {
    res.writeHead(200,{'Content-Type':'text/html;charset=utf-8','Cache-Control':'no-store'});
    res.end(fs.readFileSync(file));
  } else {
    res.writeHead(404);
    res.end('Page not built');
  }
}).listen(8462,'127.0.0.1',()=>console.log('Lesson test at http://127.0.0.1:8462/tests/browser.html'));
