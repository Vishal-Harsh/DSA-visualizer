const Search = (() => {
  const lines = {
    binary: [
      'class Solution {',
      '  public int search(int[] nums, int target) {',
      '    int low = 0, high = nums.length - 1;',
      '    while (low <= high) {',
      '      int mid = low + (high - low) / 2;',
      '      if (nums[mid] == target)',
      '        return mid;  // Found',
      '      if (nums[mid] < target)',
      '        low = mid + 1;   // Look right',
      '      else',
      '        high = mid - 1;  // Look left',
      '    }',
      '    return -1;  // No match',
      '  }',
      '}'
    ],
    linear: [
      'class Solution {',
      '  public int search(int[] nums, int target) {',
      '    int i = 0;  // First position',
      '    while (i < nums.length) {',
      '      if (nums[i] == target)',
      '        return i;  // Found',
      '      i++;  // Move one place right',
      '    }',
      '    return -1;  // No match',
      '  }',
      '}'
    ]
  };
  lines.ordered=[
    ...lines.linear.slice(0,6),
    '      if (nums[i] > target)',
    '        return -1;  // Already past it',
    ...lines.linear.slice(6)
  ];

  function parse(list, rawTarget) {
    const valid = /^-?\d+$/;
    const parts = list.trim().split(/\s*,\s*|\s+/);
    if (!parts.every(x=>valid.test(x))) throw Error('Enter whole numbers separated by commas or spaces. Check for an empty spot.');
    if (parts.length>15) throw Error('Use up to 15 numbers so each box stays readable.');
    if (!valid.test(rawTarget.trim())) throw Error('Type one whole number to find.');
    const nums = parts.map(Number);
    const target = Number(rawTarget);
    if ([...nums,target].some(x=>Math.abs(x)>=100000)) throw Error('Use numbers from −99999 through 99999.');
    if (nums.some((x,i)=>i && x<nums[i-1])) throw Error('Put the numbers in order, smallest to largest. Binary search depends on that order.');
    return {nums, target};
  }

  function trace(method, nums, target) {
    const steps = [];
    const n = nums.length;
    const record = (line,kind,actor,speech,note,values) => steps.push({line,kind,actor,speech,note,...values});
    if (method==='linear' || method==='ordered') {
      const ordered=method==='ordered';
      let i = 0;
      const emit=(...args)=>record(...args,{i});
      emit(3,'start','prof','Let’s find page '+target+' one page at a time.','Start at index 0, the first position.');
      while (true) {
        const more = i < n;
        emit(4,'check','pip',more?'Another page to check!':'That was the last page.',more?
          i+' is less than '+n+', so position '+i+' exists.':i+' is no longer less than '+n+', so we stop looking.');
        if (!more) break;
        const value = nums[i];
        const equal = value === target;
        emit(5,'open','kit',equal?'There’s page '+target+'!':'Page '+value+'… is that it?',
          equal?value+' equals the target, so we found a match.':value+' is different from '+target+', so this is not the one.');
        if (equal) {
          record(6,'found','kit','Found it at position '+i+'!','Return index '+i+' because nums['+i+'] is '+target+'.',{i,result:i});
          return steps;
        }
        if (ordered) {
          const past=value>target;
          emit(7,'larger','pip',past?'We passed the number!':'Are we past it yet?',past?
            value+' is greater than '+target+', so no later box can match.':
            value+' is less than '+target+', so the next box could still match.');
          if(past){
            record(8,'past','prof','All later pages are too big.','Return −1 now because the rest of the array is too large.',{i,result:-1});
            return steps;
          }
        }
        i++;
        emit(ordered?9:7,'discard','prof','Set that page aside.','Add 1 to i, moving from index '+(i-1)+' to '+i+'.');
      }
      record(ordered?11:9,'miss','pip','No page with that number.','Return −1 because we checked every position without a match.',{i,result:-1});
      return steps;
    }
    let low=0, high=n-1, mid=null;
    const emit=(...args)=>record(...args,{low,high,mid});
    emit(3,'start','prof','Kit, can you find page '+target+'?','Start with the whole array, from index 0 to index '+high+'.');
    while (true) {
      mid=null;
      const more = low <= high;
      emit(4,'check','pip',more?(low===high?'One page left. Check it too!':'Both ends still count!'):'The bookmarks crossed!',
        more?low+' ≤ '+high+', so '+(high===low?'one position remains to check.':'we can still look between the two ends.'):
          low+' is past '+high+', so there are no positions left.');
      if(!more) break;
      mid=low+Math.floor((high-low)/2);
      const value=nums[mid];
      emit(5,'open','kit','What’s on the middle page?',
        'The middle index is '+low+' + ('+high+' − '+low+') ÷ 2, rounded down to '+mid+'.');
      const equal=value===target;
      emit(6,'match','kit',equal?'Look! It’s page '+target+'!':'Is '+value+' the page we want?',
        equal?value+' equals '+target+', so the middle box is a match.':value+' is different from '+target+', so keep looking.');
      if(equal){
        record(7,'found','kit','We found it at index '+mid+'!','Return the index '+mid+', where the number '+target+' sits.',{low,high,mid,result:mid});
        return steps;
      }
      const small=value<target;
      emit(8,'compare','prof',small?'Our page is farther right.':'Our page must be earlier.',
        small?value+' is less than '+target+', so every number to its left is too small too.':
          value+' is greater than '+target+', so the test “less than” is false.');
      if(small){
        const start=low;
        low=mid+1;
        emit(9,'discard','kit','I’ll put the smaller pages aside.',
          'Move low to '+low+' and rule out '+range(start,mid)+'.');
      }else{
        emit(10,'else','pip','Don’t check this page twice!',
          'Since '+value+' is neither equal to nor less than '+target+', it must be too large.');
        const end=high;
        high=mid-1;
        emit(11,'discard','kit','I’ll set the bigger pages aside.',
          'Move high to '+high+' and rule out '+range(mid,end)+'.');
      }
    }
    record(13,'miss','pip','That page isn’t in our book.','Return −1 because the remaining range is empty.',{low,high,mid,result:-1});
    return steps;
  }
  function range(a,b){return a===b?'index '+a:'indices '+a+' through '+b}
  return {lines,trace,parse};
})();
if (typeof module!=='undefined') module.exports=Search;
