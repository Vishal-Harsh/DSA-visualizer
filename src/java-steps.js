'use strict';
// An offline interpreter for the small set of JVM instructions used by these
// lessons. The compiler embeds fixed programs. Visitor input is always data.
const JavaSteps=(()=>{
  const params=d=>d.slice(1,d.indexOf(')')).match(/\[*(?:[ZBCSIJFD]|L[^;]+;)/g)||[];
  const integer=x=>Number(x)|0;
  const wide=x=>BigInt.asIntN(64,BigInt(x));
  const shortType=x=>x==='Z'?0:x==='J'?0n:x[0]==='L'||x[0]==='['?null:0;
  const string=(x,t)=>t==='C'?String.fromCharCode(x):t==='Z'?String(!!x):String(x);
  const arrays=new WeakMap();
  const mark=(a,t)=>{arrays.set(a,t);return a};
  function fromInput(x,t){
    if(x==null)return null;
    if(t[0]==='[')return mark(x.map(v=>fromInput(v,t.slice(1))),t);
    return t==='J'?BigInt(x):t==='C'?x.charCodeAt(0):t==='Z'?+x:x;
  }
  function snapshot(x,t=''){
    if(x==null)return null;
    if(Array.isArray(x))return x.map(v=>snapshot(v,(arrays.get(x)||t).slice(1)));
    if(typeof x==='object'){
      if(x.nodeId!==undefined)return '#'+x.nodeId+'('+x.val+')';
      if(x.map)return Array.from(x.map,([k,v])=>[snapshot(k),snapshot(v)]);
      if(x.items)return x.items.map(v=>snapshot(v));
      return x.text??String(x);
    }
    if(t==='Z'||t==='Ljava/lang/Boolean;')return !!x;
    if(t==='C')return String.fromCharCode(x);
    if(typeof x==='bigint')return Number.isSafeInteger(Number(x))?Number(x):String(x);
    return x;
  }
  function native(owner,name,desc,self,args){
    const [x,y,z,w,k]=args;
    if(owner==='java/lang/Boolean'&&name==='valueOf')return !!x;
    if(name==='booleanValue')return +self;
    if(owner==='java/lang/Character'&&name==='valueOf')return String.fromCharCode(x);
    if(name==='charValue')return self.charCodeAt(0);
    if(name==='valueOf'&&['java/lang/Integer','java/lang/Long','java/lang/Character','java/lang/Boolean'].includes(owner))return x;
    if(['intValue','longValue','charValue','booleanValue'].includes(name))return self;
    if(['java/util/HashMap','java/util/Map','java/util/LinkedHashMap','java/util/HashSet','java/util/Set'].includes(owner)){
      if(name==='<init>'){self.map=new Map();return}
      const m=self.map;
      switch(name){
        case 'size':return m.size;
        case 'clear':m.clear();return;
        case 'isEmpty':return +!m.size;
        case 'contains':case 'containsKey':return +m.has(x);
        case 'get':return m.get(x)??null;
        case 'getOrDefault':return m.get(x)??y;
        case 'add':{const ok=!m.has(x);m.set(x,true);return +ok}
        case 'put':case 'putIfAbsent':{const v=m.get(x)??null;if(name==='put'||v===null)m.set(x,y);return v}
        case 'remove':{if(owner.endsWith('Set'))return +m.delete(x);const v=m.get(x)??null;m.delete(x);return v}
      }
    }
    if(owner==='java/lang/Math'){
      if(name==='min')return x<y?x:y;
      if(name==='max')return x>y?x:y;
      if(name==='abs')return x<0?-x:x;
      if(['sqrt','ceil','floor','pow','log','round','sin','cos','cbrt'].includes(name))return Math[name](...args);
    }
    if(['ArrayList','List','LinkedList','Stack','Queue','Deque','ArrayDeque','PriorityQueue','Collection'].some(type=>owner==='java/util/'+type)){
      if(name==='<init>'){self.items=x?.items?.slice()||[];return}
      const a=self.items,last=a.length-1;
      const heap=self.type==='java/util/PriorityQueue';
      const stack=self.type==='java/util/Stack';
      if(!a)throw Error('No collection here.');
      switch(name){
        case 'size':return a.length;
        case 'isEmpty':case 'empty':return +!a.length;
        case 'clear':a.length=0;return;
        case 'contains':return +a.includes(x);
        case 'indexOf':return a.indexOf(x);
        case 'get':return a[x];
        case 'set':{const old=a[x];a[x]=y;return old}
        case 'addFirst':case 'offerFirst':a.unshift(x);return 1;
        case 'push':if(stack)a.push(x);else a.unshift(x);return x;
        case 'add':case 'offer':case 'addLast':case 'offerLast':{
          if(args.length===2)a.splice(x,0,y);
          else a.push(x);
          if(heap){
            let i=a.length-1;
            while(i>0){
              const parent=(i-1)>>1;
              if(a[parent]<=a[i])break;
              [a[parent],a[i]]=[a[i],a[parent]];i=parent;
            }
          }
          return 1;
        }
        case 'pop':return stack?a.pop():a.shift();
        case 'peek':return (stack?a[last]:a[0])??null;
        case 'element':case 'peekFirst':case 'getFirst':return a[0]??null;
        case 'getLast':case 'peekLast':return a[last]??null;
        case 'pollLast':case 'removeLast':return a.pop()??null;
        case 'pollFirst':case 'removeFirst':return a.shift()??null;
        case 'remove':case 'poll':{
          if(args.length===1&&desc.startsWith('(I'))return a.splice(x,1)[0];
          const i=args.length===1?a.indexOf(x):0;
          if(i<0||!a.length)return args.length===1?0:null;
          const old=a[i];
          if(heap){
            const tail=a.pop();
            if(i<a.length)a[i]=tail;
            for(let j=i;j<a.length;){
              let k=2*j+1;
              if(k+1<a.length&&a[k+1]<a[k])k++;
              if(k>=a.length||a[j]<=a[k])break;
              [a[j],a[k]]=[a[k],a[j]];j=k;
            }
          }else a.splice(i,1);
          return args.length===1?1:old;
        }
        case 'toArray':return mark(a.slice(),arrays.get(x)||'[Ljava/lang/Object;');
      }
    }
    if(owner==='java/util/Collections'&&name==='reverse'){x.items.reverse();return}
    if(owner==='java/util/Collections'&&name==='sort'){x.items.sort((a,b)=>a<b?-1:a>b?1:0);return}
    if(owner==='java/util/Arrays'){
      if(name==='sort'||name==='fill'){
        const start=args.length>=3?y:0,end=args.length>=3?z:x.length;
        if(name==='fill')x.fill(args.at(-1),start,end);
        else x.splice(start,end-start,...x.slice(start,end).sort((a,b)=>a<b?-1:a>b?1:0));
        return;
      }
      if(name==='copyOf'||name==='copyOfRange'){
        const first=name==='copyOf'?0:y,size=(name==='copyOf'?y:z)-first;
        const a=x.slice(first,first+size),t=arrays.get(x);
        if(size>20000)throw Error('Please try a smaller array.');
        while(a.length<size)a.push(shortType(t.slice(1)));
        return mark(a,t);
      }
      if(name==='equals')return +(x.length===y.length&&x.every((a,i)=>a===y[i]));
      if(name==='toString')return '['+snapshot(x).join(', ')+']';
    }
    if(owner==='java/lang/System'&&name==='arraycopy'){z.splice(w,k,...x.slice(y,y+k));return}
    if(owner==='java/lang/StringBuilder'||owner==='java/lang/StringBuffer'){
      switch(name){
        case '<init>': self.text=typeof x==='string'?x:'';return;
        case 'append': self.text+=string(x,params(desc)[0]);return self;
        case 'toString':return self.text;
        case 'reverse':self.text=self.text.split('').reverse().join('');return self;
        case 'deleteCharAt':self.text=self.text.slice(0,x)+self.text.slice(x+1);return self;
        case 'setLength':self.text=self.text.slice(0,x).padEnd(x,'\0');return;
        case 'setCharAt':self.text=self.text.slice(0,x)+String.fromCharCode(y)+self.text.slice(x+1);return;
      }
      self=self.text;
    }
    if(typeof self==='string'||owner==='java/lang/String'){
      switch(name){
        case '<init>':self.text=typeof x==='string'?x:snapshot(x).join('');return;
        case 'valueOf':return Array.isArray(x)?snapshot(x).join(''):string(x,params(desc)[0]);
        case 'length':return self.length;
        case 'isEmpty':return +!self.length;
        case 'charAt':if(x<0||x>=self.length)throw Error('Character outside the word.');return self.charCodeAt(x);
        case 'substring':return self.substring(x,y);
        case 'toCharArray':return fromInput(self.split(''),'[C');
        case 'equals':return +(self===x);
        case 'compareTo':{
          for(let i=0;i<Math.min(x.length,self.length);i++)if(self[i]!==x[i])return self.charCodeAt(i)-x.charCodeAt(i);
          return self.length-x.length;
        }
        case 'contains':return +self.includes(x);
        case 'indexOf':case 'lastIndexOf':return self[name](typeof x==='number'?String.fromCharCode(x):x,y);
        case 'startsWith':case 'endsWith':return +self[name](...args);
        case 'concat':case 'toLowerCase':case 'toUpperCase':case 'trim':return self[name](...args);
        case 'split':return mark(self.split(x==='\\s+'?/\s+/:x),'[Ljava/lang/String;');
      }
    }
    if(owner==='java/lang/Character'){
      const c=String.fromCharCode(x);
      if(name==='isDigit')return +/[0-9]/.test(c);
      if(name==='isLetter')return +/[a-z]/i.test(c);
      if(name==='isLetterOrDigit')return +/[a-z0-9]/i.test(c);
      if(name==='toLowerCase'||name==='toUpperCase')return c[name]().charCodeAt(0);
    }
    if(owner==='java/lang/Integer'||owner==='java/lang/Long'){
      if(name==='parseInt'||name==='parseLong')return name==='parseInt'?Number(x):BigInt(x);
      if(name==='toString')return x.toString(y);
      if(name==='bitCount')return (x>>>0).toString(2).replaceAll('0','').length;
      if(name==='toBinaryString')return (x>>>0).toString(2);
    }
    if(name==='clone'&&Array.isArray(self))return mark(self.slice(),arrays.get(self));
    throw Error('Unknown Java operation '+owner+'.'+name+desc);
  }
  function run({methods,constants,owner,doubly},input){
    const frames=[],calls=[],nodes=[];
    function makeNode(val,tree=false){
      const node={val,tree,nodeId:nodes.length};
      nodes.push(node);
      return node;
    }
    function convert(x,t){
      if(t.endsWith('$Node;')){
        let prior=null,head=null;
        for(const val of x){
          const node=makeNode(val);
          if(!head)head=node;
          if(prior)prior.next=node;
          if(doubly)node.prev=prior;
          prior=node;
        }
        return head;
      }
      if(t.endsWith('$Tree;')){
        if(!x.length||x[0]==null)return null;
        const root=makeNode(x[0],true),todo=[root];
        for(let i=1;i<x.length;){
          const node=todo.shift();
          if(!node)throw Error('A child needs a parent. Check the empty spots.');
          for(const side of ['left','right']){
            if(i<x.length&&x[i]!=null)todo.push(node[side]=makeNode(x[i],true));
            i++;
          }
        }
        return root;
      }
      return fromInput(x,t);
    }
    function output(x,t){
      if(!t.endsWith('$Node;')&&!t.endsWith('$Tree;'))return snapshot(x,t);
      const result=[],todo=[x],visited=new Set();
      while(todo.length){
        const node=todo.shift();
        if(!node){result.push(null);continue}
        if(visited.has(node))throw Error('The output has a loop.');
        visited.add(node);result.push(node.val);
        if(node.tree)todo.push(node.left,node.right);
        else if(node.next)todo.push(node.next);
      }
      while(result.length&&result.at(-1)===null)result.pop();
      return result;
    }
    let budget=300000,allocated=0,volume=0,serial=0;
    function allocate(type,dims){
      const [n,...rest]=dims;
      if(n<0||n>20000||(allocated+=n)>100000)throw Error('Try smaller values so the picture fits.');
      const a=new Array(n);
      if(rest.length)for(let i=0;i<n;i++)a[i]=allocate(type.slice(1),rest);
      else a.fill(shortType(type.slice(1)));
      return mark(a,type);
    }
    function execute(method,args){
      const {name,desc,locals,lines}=method, bytes=method.bytes??=Uint8Array.from(atob(method.body),x=>x.charCodeAt(0));
      const stack=[],slots=[];
      let start=0;
      params(desc).forEach((t,i)=>{slots[start]=args[i];start+=t==='J'||t==='D'?2:1});
      const call={name,id:serial++,args:args.map(v=>snapshot(v)),line:0};
      calls.push(call);
      if(calls.length>150)throw Error('Please try fewer recursive calls.');
      let pc=0,current=0,read=[],test,returned=false,value,child,field;
      const pop=()=>stack.pop(),push=x=>stack.push(x);
      const u1=()=>bytes[pc++],u2=()=>(u1()<<8)+u1(),s1=()=>u1()<<24>>24,s2=()=>u2()<<16>>16;
      function capture(at,action){
        const vars={};
        for(const [from,end,label,t,slot] of locals){
          if(from<=at&&at<end)vars[label]=snapshot(slots[slot],t);
        }
        const accesses=read.map(({array,i,write,mapKey,operation})=>{
          let row;
          const local=locals.find(([from,end,key,t,slot])=>from<=at&&at<end&&slots[slot]===array)
            ||locals.find(([from,end,key,t,slot])=>from<=at&&at<end&&t.startsWith('[[')&&Array.isArray(slots[slot])&&(row=slots[slot].indexOf(array))>=0);
          return {key:local?.[2],row,i,write,mapKey,operation};
        });
        const frame={line:current,vars,accesses,test,child,action,method:name,depth:calls.length-1,path:calls.map(c=>c.id),call:call.id};
        if(nodes.length){
          frame.heap=nodes.map(n=>({id:n.nodeId,val:n.val,tree:n.tree,next:n.next?.nodeId,prev:n.prev?.nodeId,left:n.left?.nodeId,right:n.right?.nodeId,child:n.child?.nodeId,random:n.random?.nodeId}));
          frame.field=field;field=undefined;
        }
        if(action==='return'){
          frame.back=snapshot(value,desc.split(')')[1]);
          if(calls.length===1)frame.result=output(value,desc.split(')')[1]);
        }
        if(frames.length>=5500||(volume+=JSON.stringify(vars).length)>4500000)throw Error('That run is very long. Try a shorter input so you can see every step.');
        frames.push(frame);read=[];test=undefined;child=undefined;
      }
      current=lines[0];
      capture(0,'enter');
      while(!returned){
        if(--budget<0)throw Error('Please reduce the input to shorten this run.');
        const at=pc,op=u1();
        current=call.line=lines[at]??current;
        if(op===0)continue;
        if(op===1)push(null);
        else if(op<=8)push(op-3);
        else if(op<11)push(BigInt(op-9));
        else if(op<14)push(op-11);
        else if(op<16)push(op-14);
        else if(op===16)push(s1());
        else if(op===17)push(s2());
        else if(op<=20){
          const c=constants[op===18?u1():u2()];
          push(op===20&&typeof c==='string'?BigInt(c.slice(0,-1)):c);
        }
        else if(op<=25)push(slots[u1()]);
        else if(op<=45)push(slots[(op-26)%4]);
        else if(op<=53){
          const i=pop(),a=pop();
          if(!a||i<0||i>=a.length)throw Error('Read outside array at '+owner+' line '+current+' ['+i+']');
          read.push({array:a,i,write:false});push(a[i]);
        }
        else if(op<=58)slots[u1()]=pop();
        else if(op<=78)slots[(op-59)%4]=pop();
        else if(op<=86){
          const v=pop(),i=pop(),a=pop();
          if(!a||i<0||i>=a.length)throw Error('Write outside array at '+owner+' line '+current+' ['+i+']');
          a[i]=v;read.push({array:a,i,write:true});
        }
        else if(op===87)pop();
        else if(op===88){if(typeof pop()!=='bigint')pop()}
        else if(op===89)push(stack.at(-1));
        else if(op===90){const a=pop(),b=pop();stack.push(a,b,a)}
        else if(op===91){const a=pop(),b=pop(),c=pop();stack.push(a,c,b,a)}
        else if(op===92){if(typeof stack.at(-1)==='bigint')push(stack.at(-1));else stack.push(stack.at(-2),stack.at(-1))}
        else if(op===95){const a=pop(),b=pop();stack.push(a,b)}
        else if(op>=96&&op<116){
          const b=pop(),a=pop(),t=op%4;
          if(op>=108&&t<2&&!b)throw Error('Cannot divide by zero.');
          const n=op<100?a+b:op<104?a-b:op<108?t===0?Math.imul(a,b):a*b:op<112?a/b:a%b;
          push(t===0?integer(n):t===1?wide(n):n);
        }
        else if(op>=116&&op<120){
          const a=pop();push(op===116?(-a|0):op===117?wide(-a):-a);
        }
        else if(op>=120&&op<132){
          const b=pop(),a=pop();
          if(op%2){
            const shift=BigInt(Number(b)&63);
            push(wide(op===121?a<<shift:op===123?a>>shift:op===125?BigInt.asUintN(64,a)>>shift:op===127?a&b:op===129?a|b:a^b));
          }else push(op===120?a<<b:op===122?a>>b:op===124?(a>>>b)|0:op===126?a&b:op===128?a|b:a^b);
        }
        else if(op===132){const slot=u1();slots[slot]=(slots[slot]+s1())|0}
        else if(op>=133&&op<=147){
          const x=pop();
          push([133,140,143].includes(op)?BigInt(Math.trunc(x)):op===136?Number(BigInt.asIntN(32,x)):op===139||op===142?Math.max(-2147483648,Math.min(2147483647,Number(x)))|0:op===145?x<<24>>24:op===146?x&65535:op===147?x<<16>>16:Number(x));
        }
        else if(op>=148&&op<=152){const b=pop(),a=pop();push(a<b?-1:a>b?1:0)}
        else if(op>=153&&op<=166||op===198||op===199){
          const offset=s2(),b=op>197?null:op<159?0:pop(),a=pop();
          const cond=op>=198?op-198:op>=165?op-165:(op-153)%6;
          const jump=cond===0?a===b:cond===1?a!==b:cond===2?a<b:cond===3?a>=b:cond===4?a>b:a<=b;
          test={a:snapshot(a),b:snapshot(b),op:['=','≠','<','≥','>','≤'][cond],jump};
          if(jump)pc=at+offset;
        }
        else if(op===167)pc=at+s2();
        else if(op>=172&&op<=177){value=op===177?undefined:pop();returned=true}
        else if(op===180||op===181){
          const [,key]=constants[u2()];
          const v=op===181?pop():null,obj=pop();
          if(!obj)throw Error('There is no node here. Check the input.');
          if(op===181)obj[key]=v;
          else push(obj[key]??null);
          field={key,id:obj.nodeId,write:op===181,value:snapshot(obj[key])};
        }
        else if(op>=182&&op<=185){
          const [host,fn,signature]=constants[u2()];
          if(op===185)pc+=2;
          const n=params(signature).length,list=stack.splice(stack.length-n,n),self=op===184?null:pop();
          let out;
          if(host===owner){
            capture(at,'call');
            out=execute(methods[fn+signature],list);
            child=fn;
          }else if(fn==='<init>'&&host.startsWith(owner+'$')){
            Object.assign(self,makeNode(list[0],host.endsWith('$Tree')));
            nodes[self.nodeId]=self;
          }else{
            if(fn==='charAt')read.push({array:self,i:list[0],write:false});
            out=native(host,fn,signature,self,list);
            if(self?.map&&list.length){
              read.push({array:self,i:[...self.map.keys()].indexOf(list[0]),write:fn.startsWith('put')||fn==='add'||fn==='remove',mapKey:snapshot(list[0]),operation:fn});
            }
            if(fn==='<init>'&&host==='java/lang/String'&&stack.at(-1)===self)stack[stack.length-1]=self.text;
          }
          if(!signature.endsWith('V'))push(out);
        }
        else if(op===187)push({type:constants[u2()]});
        else if(op===188)push(allocate('['+'????ZCFDBSIJ'[u1()],[pop()]));
        else if(op===189){
          const type=constants[u2()];
          push(allocate('['+(type.startsWith('[')?type:'L'+type+';'),[pop()]));
        }
        else if(op===190)push(pop().length);
        else if(op===192)pc+=2;
        else if(op===197){const t=constants[u2()],n=u1();push(allocate(t,stack.splice(stack.length-n,n)))}
        else throw Error(owner+' unsupported bytecode '+op+' on line '+current);
        const next=lines[pc];
        if(returned||pc<at||next&&next!==current){
          // A declaration's scope starts at the instruction following the store.
          const declared=locals.some(([from])=>from===pc);
          capture(!returned&&declared?pc:at,returned?'return':'step');
        }
      }
      calls.pop();
      return value;
    }
    const main=Object.values(methods).find(m=>m.name==='solve');
    execute(main,params(main.desc).map((t,i)=>convert(input[i],t)));
    return frames;
  }
  return {run};
})();
if(typeof module!=='undefined')module.exports=JavaSteps;
