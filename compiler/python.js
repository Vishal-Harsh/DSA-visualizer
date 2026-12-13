'use strict';
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const {execFileSync}=require('node:child_process');
const root=path.join(__dirname,'..');
function parse(problems){
  const input=problems.map(p=>p.code).join('\0');
  const reader=path.join(__dirname,'PythonTrees.java');
  const key=crypto.createHash('sha256').update(input).update(fs.readFileSync(reader)).digest('hex');
  const cache=path.join(root,'.tools','python-'+key+'.jsonl');
  if(!fs.existsSync(cache)){
    const result=execFileSync('java',['-Dfile.encoding=UTF-8',reader],{input,maxBuffer:64*1024*1024,timeout:60000});
    fs.mkdirSync(path.dirname(cache),{recursive:true});
    const temp=cache+'.'+process.pid;
    fs.writeFileSync(temp,result);
    fs.renameSync(temp,cache);
  }
  const ast=fs.readFileSync(cache,'utf8').trim().split(/\r?\n/).map(s=>JSON.parse(s));
  if(ast.length!==problems.length)throw Error('Missing Python source tree');
  return ast;
}
const operations={
  CONDITIONAL_OR:'or',CONDITIONAL_AND:'and',EQUAL_TO:'==',NOT_EQUAL_TO:'!=',LESS_THAN:'<',GREATER_THAN:'>',
  LESS_THAN_EQUAL:'<=',GREATER_THAN_EQUAL:'>=',OR:'|',AND:'&',XOR:'^',LEFT_SHIFT:'<<',RIGHT_SHIFT:'>>',
  PLUS:'+',MINUS:'-',MULTIPLY:'*',DIVIDE:'//',REMAINDER:'%'
};
const aliases={from:'start_at',in:'in_order',pass:'one_pass',len:'width',range:'span',min:'smallest',max:'largest',list:'items'};
function printPython(p,trees){
  const names={},imports=new Set(),src=p.code.split('\n'),out=[],map=[null],groups={},loops={};
  const rename=s=>Object.hasOwn(aliases,s)?(names[s]=aliases[s]):s;
  const defaultValue=t=>({int:'0',long:'0',double:'0.0',boolean:'False',char:'"\\0"'})[t]||'None';
  const isChar=n=>n.t==='char'||n.t==='Character';
  const number=n=>isChar(n)?'ord('+expr(n)+')':expr(n);
  const asString=n=>isChar(n)||n.t==='String'?expr(n):'str('+expr(n)+')';
  const plain=n=>n.k==='PARENTHESIZED'?plain(n.value):n;
  const type=n=>n.t.split('<')[0];
  const use=name=>{imports.add(name)};
  let indent=0,before=[],after=[],onSuccess=[],last=0;
  function invoke(n,statement){
    const {obj:o,name}=n.fn;
    const a=n.args,parts=a.map(z=>expr(z)),[x,y]=parts;
    if(!o)return rename(name)+'('+parts.join(', ')+')';
    const obj=expr(o),kind=type(o);
    if(kind==='Math'){
      if(name==='floor'){use('from math import floor');return 'floor('+x+')'}
      return name+'('+parts.join(', ')+')';
    }
    if(kind==='Collections'||kind==='Arrays'){
      if(name==='sort'||name==='reverse')return x+'.'+name+'()';
      if(name==='fill')return x+'[:] = ['+y+'] * len('+x+')';
      if(name==='copyOf'){
        // Two exercises grow a buffer. A slice alone cannot extend it.
        if(y==='n + 1'&&x==='items')return x+' + [None]';
        if(x==='matches'&&y==='2 * used')return x+' + [None] * used';
        return x+'[:'+y+']';
      }
    }
    if(kind==='Integer'){
      if(name==='parseInt')return 'int('+x+')';
      if(name==='toString')return 'str('+x+')';
      if(name==='valueOf')return x;
    }
    if(kind==='Character'&&name==='isLetterOrDigit')return x+'.isalnum()';
    if(kind==='StringBuilder'){
      if(name==='toString'){
        if(o.fn?.name==='reverse')return '"".join(reversed('+expr(o.fn.obj)+'))';
        return '"".join('+obj+')';
      }
      if(name==='reverse')return obj+'.reverse()';
      if(name==='append'){
        // Java chains append calls. Keep one source statement for the step.
        const chunks=[asString(a[0])];
        let v=o;
        while(v.fn?.name==='append'){chunks.unshift(asString(v.args[0]));v=v.fn.obj}
        return expr(v)+'.extend('+chunks.join(' + ')+')';
      }
      if(name==='setLength')return 'del '+obj+'['+x+':]';
    }
    if(name==='length'||name==='size')return 'len('+obj+')';
    if(name==='isEmpty'||name==='empty')return 'not '+obj;
    if(kind==='String'||kind==='StringBuilder'){
      if(name==='charAt')return obj+'['+x+']';
      if(name==='equals')return obj+' == '+x;
      if(name==='valueOf')return a[0].t==='char[]'?'"".join('+x+')':asString(a[0]);
      if(name==='indexOf')return obj+'.find('+x+')';
      if(name==='substring')return obj+'['+x+':'+(y||'')+']';
      if(name==='split')return obj+'.split('+x+')';
      if(name==='compareTo')return '(('+obj+' > '+x+') - ('+obj+' < '+x+'))';
    }
    if(kind==='HashMap'){
      if(name==='put')return obj+'['+x+'] = '+y;
      if(name==='containsKey')return x+' in '+obj;
      if(name==='putIfAbsent')return obj+'.setdefault('+x+', '+y+')';
      if(name==='get'||name==='getOrDefault')return obj+'.get('+parts.join(', ')+')';
      if(name==='remove')return obj+'.pop('+x+', None)';
    }
    if(kind==='HashSet'){
      if(name==='contains')return x+' in '+obj;
      if(name==='remove')return obj+'.discard('+x+')';
      if(name==='add'){
        const add=obj+'.add('+x+')';
        if(statement)return add;
        onSuccess.push(add);
        return x+' not in '+obj;
      }
    }
    if(kind==='PriorityQueue'){
      if(name==='peek')return obj+'[0]';
      if(name==='offer'||name==='add')return 'heappush('+obj+', '+x+')';
      if(name==='poll')return 'heappop('+obj+')';
    }
    if(name==='get')return obj+'['+x+']';
    if(name==='add'||name==='offer'||name==='addLast'||name==='push')return obj+'.append('+x+')';
    if(name==='pop'||name==='removeLast')return obj+'.pop()';
    if(name==='peekLast'||(name==='peek'&&kind==='Stack'))return obj+'[-1]';
    if(name==='peekFirst'||name==='peek')return obj+'[0]';
    if(name==='removeFirst'||(name==='remove'&&!a.length))return obj+'.popleft()';
    if(name==='remove'){
      if(a[0].t==='int')return obj+'.pop('+x+')';
      return 'if '+x+' in '+obj+': '+obj+'.remove('+x+')';
    }
    if(name==='toArray'||name==='clone')return obj+'.copy()';
    throw Error('Unknown method '+kind+'.'+name);
  }
  function expr(n,statement=false){
    if(!n)return '';
    const {k,value:v,left:l,right:r}=n;
    if(k in operations){
      if(n.t==='String'&&k==='PLUS')return asString(l)+' + '+asString(r);
      let op=operations[k];
      if(k==='DIVIDE'&&n.t==='double')op='/';
      if((k==='EQUAL_TO'||k==='NOT_EQUAL_TO')&&(l.k==='NULL_LITERAL'||r.k==='NULL_LITERAL'))op=k==='EQUAL_TO'?'is':'is not';
      if(l.fn?.name==='compareTo'&&r.value==='0')return expr(l.fn.obj)+' '+op+' '+expr(l.args[0]);
      const numeric=!['==','!=','<=','>=','>','<','is','is not'].includes(op)||isChar(l)!==isChar(r);
      const operand=child=>{
        let s=numeric?number(child):expr(child);
        // Python compares after bit operations, and chains adjacent comparisons.
        if(child.k==='CONDITIONAL_EXPRESSION'||(child.k in operations&&
            (/^(?:AND|OR|XOR|LEFT_SHIFT|RIGHT_SHIFT)$/.test(child.k)||child.t==='boolean'&&k!=='CONDITIONAL_AND'&&k!=='CONDITIONAL_OR')))s='('+s+')';
        return s;
      };
      return operand(l)+' '+op+' '+operand(r);
    }
    switch(k){
      case 'IDENTIFIER':return rename(n.name);
      case 'INT_LITERAL':case 'LONG_LITERAL':case 'DOUBLE_LITERAL':return n.value;
      case 'CHAR_LITERAL':case 'STRING_LITERAL':return JSON.stringify(n.value);
      case 'BOOLEAN_LITERAL':return n.value==='true'?'True':'False';
      case 'NULL_LITERAL':return 'None';
      case 'PARENTHESIZED':return '('+expr(v)+')';
      case 'TYPE_CAST':{
        if(n.t==='char')return isChar(v)?expr(v):'chr('+expr(v)+')';
        if(n.t==='double')return 'float('+expr(v)+')';
        if(v.t==='double')return 'int('+expr(v)+')';
        return number(v);
      }
      case 'UNARY_MINUS':return '-'+number(v);
      case 'BITWISE_COMPLEMENT':return '~'+number(v);
      case 'UNSIGNED_RIGHT_SHIFT':return '(('+expr(l)+' & 0xffffffff) >> '+expr(r)+')';
      case 'LOGICAL_COMPLEMENT':{
        const term=expr(v);
        if(term.startsWith('not '))return 'bool('+term.slice(4)+')';
        if(term.includes(' in ')&&v.fn)return term.replace(' in ',' not in ');
        if(v.fn?.name==='equals')return term.replace(' == ',' != ');
        return 'not '+term;
      }
      case 'CONDITIONAL_EXPRESSION':return expr(n.yes)+' if '+expr(n.test)+' else '+expr(n.no);
      case 'ARRAY_ACCESS':return expr(n.obj)+'['+expr(n.index)+']';
      case 'MEMBER_SELECT':
        if(n.name==='length')return 'len('+expr(n.obj)+')';
        if(n.name==='MAX_VALUE')return n.obj.name==='Integer'?'2147483647':'9223372036854775807';
        if(n.name==='MIN_VALUE')return '(-2147483648)';
        return expr(n.obj)+'.'+n.name;
      case 'ASSIGNMENT':return expr(l)+' = '+expr(r);
      case 'METHOD_INVOCATION':return invoke(n,statement);
      case 'NEW_ARRAY':{
        if(n.values)return '['+n.values.map(z=>expr(z)).join(', ')+']';
        const dims=n.dims.map(z=>expr(z)),fill=defaultValue(n.t.slice(0,-2*dims.length));
        const size=dims.at(-1),row='['+fill+'] * '+(plain(n.dims.at(-1)).k in operations?'('+size+')':size);
        return dims.length===1?row:'['+row+' for _ in range('+dims[0]+')]';
      }
      case 'NEW_CLASS':{
        const args=n.args.map(z=>expr(z));
        switch(type(n)){
          case 'String':return '"".join('+args[0]+')';
          case 'Tree':case 'Node':return type(n)+'('+args.join(', ')+')';
          case 'StringBuilder':case 'ArrayList':case 'Stack':return args.length?'list('+args[0]+')':'[]';
          case 'HashMap':return '{}';
          case 'HashSet':return 'set()';
          case 'ArrayDeque':use('from collections import deque');return 'deque()';
          case 'PriorityQueue':use('from heapq import heappop, heappush');return '[]';
        }
        break;
      }
      case 'POSTFIX_INCREMENT':case 'POSTFIX_DECREMENT':case 'PREFIX_INCREMENT':case 'PREFIX_DECREMENT':{
        const target=expr(v),update=target+(k.endsWith('INCREMENT')?' += 1':' -= 1');
        if(statement)return update;
        (k.startsWith('PRE')?before:after).push(update);
        return target;
      }
      default:
        if(k.endsWith('_ASSIGNMENT')){
          const op=operations[k.replace('_ASSIGNMENT','')];
          if(op)return expr(l)+' '+op+'= '+(n.t==='String'?asString(r):number(r));
        }
    }
    throw Error('Unsupported '+k+' on line '+n.line+' '+src[n.line-1]);
  }
  function emit(text){
    out.push(text?'    '.repeat(indent)+text:'');
    return out.length;
  }
  function write(n,text,end=n.end){
    const start=out.length+1;
    for(const line of before)emit(line);
    const note=src[end-1]?.split('//')[1]?.trim()
      .replace('A long keeps the large product.', 'Python integers grow to hold the product.')
      .replace('A wider number protects the multiplication.', 'Multiply using whole numbers.')
      .replace('Big totals may exceed an int.', 'Keep the total as a whole number.')
      .replace('Negating the smallest int needs long.', 'Python can hold the positive magnitude too.')
      .replace(/\bnull\b/g,'None').replace(/\bfalse\b/g,'False');
    const primary=emit(text+(note?'  # '+note:''));
    for(const line of after)emit(line);
    if(start!==out.length)groups[primary]=[start,out.length];
    before=[];after=[];
    for(let i=n.line;i<=end;i++)map[i]=primary;
    return primary;
  }
  function block(body,repeat,header){
    indent++;
    if(onSuccess.length){
      for(const update of onSuccess)emit(update);
      groups[header]=[header,out.length];
      onSuccess=[];
    }
    if(body.k==='BLOCK'){
      for(const item of body.body)statement(item,repeat);
      if(body.end>body.line)map[body.end]=header;
    }else statement(body,repeat);
    indent--;
  }
  function stmtText(n){
    if(n.k==='VARIABLE')return rename(n.name)+' = '+(n.value?expr(n.value):'None');
    if(n.k==='EXPRESSION_STATEMENT')return expr(n.value,true);
    throw Error('Unknown statement '+n.k);
  }
  function loop(n){
    const init=n.init[0],name=rename(init.name),t=n.test,u=n.update[0];
    // A range would freeze the endpoint of a growing queue, and skip
    // the final counter change. Spell out the three actions separately.
    emit(stmtText(init));
    const header=write(n,'while '+expr(t)+':',n.line);
    const repeat={text:init.t==='char'?name+' = chr(ord('+name+') + 1)':stmtText(u),skips:{}};
    block(n.body,repeat,header);
    indent++;
    const increment=emit(repeat.text);
    indent--;
    loops[n.line]={name,offset:increment-header,skips:repeat.skips};
  }
  function branch(n,repeat,prefix){
    const header=write(n,prefix+' '+expr(plain(n.test))+':',n.test.end);
    block(n.yes,repeat,header);
    // Some branches jump directly to the counter update without a
    // separate bytecode location for the continue statement.
    const first=n.yes.body?.[0]||n.yes;
    if(repeat&&first.k==='CONTINUE')repeat.skips[n.test.end]=repeat.skips[first.line];
    if(n.no?.k==='IF')branch(n.no,repeat,'elif');
    else if(n.no){
      emit('else:');
      block(n.no,repeat,header);
    }
  }
  function statement(n,repeat){
    switch(n.k){
      case 'VARIABLE':case 'EXPRESSION_STATEMENT':write(n,stmtText(n));break;
      case 'RETURN':write(n,n.value?'return '+expr(n.value):'return');break;
      case 'BREAK':write(n,'break');break;
      case 'CONTINUE':
        if(repeat)repeat.skips[n.line]=emit(repeat.text);
        write(n,'continue');break;
      case 'IF':branch(n,repeat,'if');break;
      case 'FOR_LOOP':loop(n);break;
      case 'WHILE_LOOP':{
        const h=write(n,'while '+expr(plain(n.test))+':',n.test.end);
        block(n.body,'',h);
        break;
      }
      default:throw Error('Unknown statement '+n.k);
    }
  }
  for(const tree of trees){
    if(out.length)emit('');
    if(tree.k==='CLASS'){
      map[tree.line]=emit('class '+tree.name+':');
      indent++;
      emit('def __init__(self, value):');
      indent++;
      for(const v of tree.fields)map[v.line]=emit('self.'+v.name+' = '+(v.name==='val'?'value':'None'));
      indent-=2;
      continue;
    }
    const head='def '+rename(tree.name)+'('+tree.params.map(v=>rename(v.name)).join(', ')+'):';
    const h=write(tree,head,tree.body.line);
    const intro=src[tree.line-2].trim();
    if(intro.startsWith('//'))emit('    # '+intro.slice(2).trim());
    block(tree.body,'',h);
    if(src[tree.line-1].includes('static void ')&&tree.body.body.at(-1)?.k!=='RETURN'){
      indent++;
      map[tree.end]=emit('return');
      indent--;
    }
  }
  const prefix=imports.size?[...imports,'']:[];
  const shift=prefix.length;
  const blocks={};
  for(const [main,[a,b]] of Object.entries(groups))blocks[+main+shift]=[a+shift,b+shift];
  for(let i=1;i<=src.length;i++){
    last=map[i]||last||1;
    map[i]=last+shift;
  }
  for(const loop of Object.values(loops))for(const i in loop.skips)loop.skips[i]+=shift;
  return {source:prefix.concat(out).join('\n'),map,names,groups:blocks,loops};
}
function translate(problems){
  if(!problems.length)return [];
  return parse(problems).map((trees,i)=>{
    try{return printPython(problems[i],trees)}
    catch(e){throw new Error(problems[i].at+' '+e.message,{cause:e})}
  });
}
module.exports={translate};
