'use strict';
const branch=(i,task,story,plan,trap,approaches,time,space,code,tests,quiz,limits,valid,options={})=>({
 at:[6,i],task,story,plan,trap,approaches:[approaches],time,space,code,tests,quiz,limits,valid,
 term:['Recursive call','A method pauses while it asks itself to solve a smaller case. A base case is one it can answer without calling itself again.'],...options
});
const subsets=(i,task,story,plan,trap,idea,tests,quiz)=>{
  const unique=i===12,unlimited=i===9,repeat=i===10,sum=unlimited||repeat,exact=i===13;
  const target=sum||exact;
  const sort=unique||target;
  const type=exact?'int k, int n':'int[] a'+(sum?', int target':'');
  const start=exact?'int[] a = {1,2,3,4,5,6,7,8,9};':sort?'Arrays.sort(a); // Keep equal choices side by side.':'';
  const cap=unlimited?'target / a[0]':exact?'k':'a.length';
  const code=`static int[][] solve(${type}) {
    ${start}
    int[] path = new int[${cap}];
    ArrayList<int[]> out = new ArrayList<>();
    choose(a, 0, path, 0, out${target?exact?', n':', target':''});
    return out.toArray(new int[0][]);
}

static void choose(int[] a, int start, int[] path, int size, ArrayList<int[]> out${target?', int left':''}) {
    ${target?`if (left == 0${exact?' && size == path.length':''}) {
        out.add(Arrays.copyOf(path, size));
        return;
    }
    if (size == path.length) {
        return;
    }`:'out.add(Arrays.copyOf(path, size)); // Save just the chosen part.'}
    for (int i = start; i < a.length; i++) {
        ${unique||repeat?`if (i > start && a[i] == a[i - 1]) {
            continue; // Same choice at this depth.
        }
        `:''}${target?`if (a[i] > left) {
            break; // Later values will also be too big.
        }
        `:''}path[size] = a[i];
        choose(a, ${unlimited?'i':'i + 1'}, path, size + 1, out${target?', left - a[i]':''});
    }
}`;
  const valid=exact?([k,n])=>k>=2&&k<=4&&n>=1&&n<=22:unlimited?([a,t])=>a.length>0&&a.length<=5&&a.every(v=>v>=2&&v<=40)&&new Set(a).size===a.length&&t>=1&&t<=14:repeat?([a,t])=>a.length>0&&a.length<=6&&a.every(x=>x>=1&&x<=50)&&t>=1&&t<=30:unique?([a])=>a.length>0&&a.length<=5&&a.every(x=>Math.abs(x)<=10):([a])=>a.length>0&&a.length<=5&&a.every(x=>Math.abs(x)<=10)&&new Set(a).size===a.length;
  return branch(i,task,story,plan,trap,idea,
    exact?'O(2⁹ × 9) as an upper bound. Each digit is taken or skipped and at most nine digits are copied.':
    unlimited?'O(n log n + n^d × (n + d)) as a loose bound for n ≥ 2. Sorting comes first, then at most n choices at each of d = target / minimum levels, scanning candidates and copying answers. One candidate takes O(d).':
    'O(n × 2ⁿ) in the worst case. Each position can be in or out, with up to n values to copy or inspect.',
    exact?'O(k) for the chosen digits and waiting calls, apart from the output.':
    unlimited?'O(d + log n) beyond the output for d waiting choices and the sort.':
    'O(n) beyond the answers for a path and at most n waiting calls.',code,tests,quiz,
    exact?'Choose k from 2 to 4 and n from 1 to 22.':unlimited?'1 to 5 different values from 2 to 40 and target from 1 to 14.':repeat?'1 to 6 values from 1 to 50 and target from 1 to 30.':'1 to 5 '+(unique?'':'different ')+'values from −10 to 10.',valid);
};
module.exports={branch,subsets};
