'use strict';
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const {execFileSync}=require('node:child_process');
const assert=require('node:assert/strict');
const unpack=require('./classfile.js');
const rows=require('../src/catalog.js')(require('../src/sheet.js'),[]);
const root=path.join(__dirname,'..');
const load=()=>fs.readdirSync(path.join(root,'src/chapters')).filter(f=>f.endsWith('.js')).sort()
  .flatMap(name=>require(path.join(root,'src/chapters',name)));
function compile(input=load()){
  const ids=new Set();
  const items=input.map(problem=>{
    const [m,i]=problem.at, row=rows.filter(r=>r.module===m)[i];
    const id='Q'+m+'_'+i;
    assert.ok(row&&!ids.has(id),'Unknown or duplicate '+id);
    ids.add(id);
    assert.ok(problem.tests.length>=2&&problem.story.length===5&&problem.quiz.length===5&&problem.plan.length>=2,id+' needs teaching details');
    const extra=[];
    if(/\bNode\b/.test(problem.code))extra.push('static class Node {\n    int val;\n    Node next'+(problem.doubly?', prev':'')+(problem.special?', '+problem.special:'')+';\n    Node(int value) { val = value; }\n}');
    if(/\bTree\b/.test(problem.code))extra.push('static class Tree {\n    int val;\n    Tree left, right;\n    Tree(int value) { val = value; }\n}');
    const note=problem.code.includes('//')?'':'// '+problem.plan[0]+'\n';
    const body=[note+problem.code.trim(),...extra].join('\n\n');
    const code='import java.util.*;\nclass Solution {\n'+body.split('\n').map(s=>s.trimEnd()?'    '+s.trimEnd():'').join('\n')+'\n}';
    const java=code.replace('class Solution {','class '+id+' {');
    const params=java.match(/\bsolve\s*\(([^)]*)\)/)[1].split(',').map(s=>{
      const [,type,name]=s.trim().replace(/\s*\[\s*\]/g,'[]').match(/^(?:final )?(\S+)\s+(\w+)$/)||[];
      assert.ok(name,id+' invalid parameter '+s);
      return [name,type];
    });
    return {...problem,code,java,params,row,id};
  });
  if(!items.length)return [];
  // Use a stable cache key for each independent lesson. Changing any test
  // data still reruns both Java and the browser engine in the test suite.
  const dest=path.join(root,'.tools','classes');
  fs.mkdirSync(dest,{recursive:true});
  const missing=[];
  for(const p of items){
    p.path=path.join(dest,p.id+'.class');
    const source=path.join(dest,p.id+'.java');
    if(fs.existsSync(p.path)&&fs.existsSync(source)&&fs.readFileSync(source,'utf8')===p.java&&fs.statSync(source).mtimeMs<=fs.statSync(p.path).mtimeMs)continue;
    fs.writeFileSync(source,p.java);
    missing.push(p.id+'.java');
  }
  if(missing.length)execFileSync('javac',['-g','-encoding','UTF-8','--release','8','-Xlint:-options',...missing],{cwd:dest,stdio:'inherit'});
  return items.map(({java,path:src,id,...p})=>({...p,vm:{...unpack(fs.readFileSync(src)),doubly:p.doubly}}));
}
const literal=(value,type,owner)=>{
  if(type==='Node'||type==='Tree')return 'build'+type+owner+'('+value.map(x=>x??'null').join(',')+')';
  if(value==null)return 'null';
  if(Array.isArray(value))return 'new '+type+'{'+value.map(v=>literal(v,type.slice(0,-2))).join(',')+'}';
  if(type==='char')return '(char)'+value.charCodeAt(0);
  return JSON.stringify(value)+(type==='long'?'L':'');
};
function adapters({params,vm:{owner},doubly,code}){
  const node=owner+'.Node',tree=owner+'.Tree';
  return [
    params.some(([,t])=>t==='Node')?`static ${node} buildNode${owner}(int... a){
        ${node} head = null;
        for(int i=a.length-1; i>=0; i--){
            ${node} next = new ${node}(a[i]);
            next.next=head;
            ${doubly?'if(head!=null)head.prev=next;':''}
            head=next;
        }
        return head;
    }`:'',
    params.some(([,t])=>t==='Tree')?`static ${tree} buildTree${owner}(Integer... data){
        if(data.length==0 || data[0]==null) return null;
        ${tree} root=new ${tree}(data[0]);
        Queue<${tree}> q=new ArrayDeque<>();
        q.add(root);
        for(int i=1;i<data.length;){
            ${tree} cur=q.remove();
            if(data[i]!=null)q.add(cur.left=new ${tree}(data[i]));
            i++;
            if(i<data.length && data[i]!=null)q.add(cur.right=new ${tree}(data[i]));
            i++;
        }
        return root;
    }`:'',
    code.includes('Node solve(')?`static int[] output${owner}(${node} cur){
        ArrayList<Integer> values=new ArrayList<>();
        ${node} previous=null;
        while(cur!=null){
            if(values.size()>256) throw new Error("Loop ${owner}");
            ${doubly?'if(cur.prev!=previous)throw new Error("Wrong back link in '+owner+'");':''}
            values.add(cur.val);
            previous=cur;
            cur=cur.next;
        }
        return values.stream().mapToInt(x->x).toArray();
    }`:'',
    code.includes('Tree solve(')?`static Object[] output${owner}(${tree} root){
        List<Integer> values=new ArrayList<>();
        List<${tree}> nodes=new ArrayList<>();
        nodes.add(root);
        for(int i=0;i<nodes.size();i++){
            if(i>500)throw new Error("Loop ${owner}");
            ${tree} node=nodes.get(i);
            values.add(node==null?null:node.val);
            if(node!=null){nodes.add(node.left);nodes.add(node.right);}
        }
        while(!values.isEmpty()&&values.get(values.size()-1)==null)values.remove(values.size()-1);
        return values.toArray();
    }`:''
  ].join('\n');
}
function reference(items){
  const dest=path.join(root,'.tools','classes');
  const program=`import java.util.*;
class Verify {
    static String encode(Object x) {
        if (x == null) return "null";
        if (x.getClass().isArray()) {
            StringJoiner parts = new StringJoiner(",", "[", "]");
            for (int i = 0; i < java.lang.reflect.Array.getLength(x); i++)
                parts.add(encode(java.lang.reflect.Array.get(x,i)));
            return parts.toString();
        }
        if (x instanceof String || x instanceof Character) {
            StringBuilder b = new StringBuilder();
            b.append((char)34);
            for(char c : x.toString().toCharArray()) {
                if (c < 32 || c == 34 || c == 92) b.append((char)92).append("u").append(String.format("%04x",(int)c));
                else b.append(c);
            }
            return b.append((char)34).toString();
        }
        return x.toString();
    }
    ${items.map(adapters).join('\n')}
    ${items.map(({code,tests,params,vm:{owner}})=>`static void check${owner}(){
        ${tests.map(([args])=>{
          const call=owner+'.solve('+args.map((v,i)=>literal(v,params[i][1],owner)).join(',')+')';
          const out=/(Node|Tree) solve\(/.test(code)?'output'+owner+'('+call+')':call;
          return 'System.out.println(encode('+out+'));';
        }).join('\n        ')}
    }`).join('\n    ')}
    public static void main(String[] args) {
        ${items.map(p=>'check'+p.vm.owner+'();').join('\n        ')}
    }
}`;
  const sha=crypto.createHash('sha256').update(program).digest('hex').slice(0,12);
  fs.writeFileSync(path.join(dest,sha+'.java'),program);
  execFileSync('javac',['-encoding','UTF-8','-cp','.',sha+'.java'],{cwd:dest,stdio:'inherit',timeout:60000});
  return execFileSync('java',['-Dfile.encoding=UTF-8','-cp','.','Verify'],{cwd:dest,encoding:'utf8',timeout:25000}).trim().split(/\r?\n/).map(s=>JSON.parse(s));
}
function embed(items){
  const python=require('./python.js').translate(items);
  const data=items.map((p,i)=>'['+JSON.stringify({...p,python:python[i]})+',('+p.valid.toString()+')]');
  return 'const Chapters=['+data.join(',\n').replaceAll('</script','<\\/script')+'].map(([p,valid])=>Workshop.make({...p,valid}));';
}
module.exports={load,compile,reference,embed};
