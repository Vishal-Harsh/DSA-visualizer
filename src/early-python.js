'use strict';
const EarlyPython=(()=>{
  // The first number on each row is the statement in the shared animation.
  // Keep source lines independent of display order and indentation.
  function program(size,entry,args,why,body){
    const map=Array(size+1).fill(null);
    const lines=[{code:'def '+entry+'('+args+'):',why}];
    map[1]=map[2]=1;
    for(const [index,depth,source,explanation] of body){
      map[index]=lines.push({code:'    '.repeat(depth)+source,why:explanation});
    }
    // Closing braces are implicit in Python. The last line of the block
    // provides a stable reference even when there is no playback frame.
    for(let i=3;i<=size;i++)map[i]??=map[i-1];
    return {lines,map};
  }
  function search(id){
    const intro='Define search with two inputs. nums is the sorted list. target is the value we want to find. The indented lines form the function.';
    const missing='Return −1 when no position is left to check. This signals that the value is missing.';
    if(id==='binary')return program(15,'search','nums, target',intro,[
      [3,1,'low, high = 0, len(nums) - 1','Set both ends in one line. len counts the items. Since the first index is 0, the last one is one less than the count.'],
      [4,1,'while low <= high:','Keep searching while at least one position remains. When low equals high, check that last position too.'],
      [5,2,'mid = low + (high - low) // 2','The // operator divides and rounds down. Move half the distance from low to high to get a whole index.'],
      [6,2,'if nums[mid] == target:','Square brackets read the number at mid. The double equals sign tests whether it matches the target.'],
      [7,3,'return mid  # Found','Stop the search and give back the position where the number was found.'],
      [8,2,'if nums[mid] < target:','Check whether the middle number is too small. Every number before it is at most that large.'],
      [9,3,'low = mid + 1  # Look right','Start the next search just after mid to skip all the numbers that are too small.'],
      [10,2,'else:','The middle number was neither equal to nor smaller than the target. It must be too large.'],
      [11,3,'high = mid - 1  # Look left','End the next search just before mid. In this sorted list, everything from mid onward is too large.'],
      [13,1,'return -1  # No match',missing]
    ]);
    const ordered=id==='ordered';
    return program(ordered?13:11,'search','nums, target',intro,[
      [3,1,'i = 0  # First position','Start at index 0, the first position in the list.'],
      [4,1,'while i < len(nums):','len counts the items. Check i before reading nums[i] because the last valid position is len(nums) − 1.'],
      [5,2,'if nums[i] == target:','Compare the value at position i with the number we want.'],
      [6,3,'return i  # Found','Stop at the first match and return its position.'],
      ...(ordered?[
        [7,2,'if nums[i] > target:','Check whether we have already passed the target in this sorted list.'],
        [8,3,'return -1  # Already past it','All later numbers are at least this large, so the target cannot appear later.']
      ]:[]),
      [ordered?9:7,2,'i += 1','The += sign adds to the old value. Move right by one position.'],
      [ordered?11:9,1,'return -1  # No match',missing]
    ]);
  }

  const basics={
    compare:[
      [3,1,'best = a  # Try A first','Give the name best to the count in basket A.'],
      [4,1,'if b > best:','Run the indented line only if B has more apples. A tie keeps A.'],
      [5,2,'best = b','Replace the count in best with the count in B.'],
      [7,1,'return best','Give the larger count back to whoever called solve.']
    ],
    bill:[
      [3,1,'unit = 2  # One cup','Each cup costs two coins. Keep this amount in unit.'],
      [4,1,'cost = cups * unit','The star means multiply. Multiply the cup count by the cost of one cup.'],
      [5,1,'total = cost + 1  # One tray','Add the single tray fee to the cost of the drinks.'],
      [6,1,'return total','Send back the complete bill.']
    ],
    cross:[
      [3,1,'left = people','Keep the number of waiting people in left. This leaves the original input unchanged.'],
      [4,1,'trips = 0','Start the trip count at zero before the ferry first moves.'],
      [5,1,'while left > 0:','Repeat the indented lines while someone is waiting. Check again after every trip.'],
      [6,2,'left = max(0, left - seats)','The max function picks the larger number. This keeps left at zero when the last group has spare seats.'],
      [7,2,'trips += 1  # Count this crossing','The += sign adds to the previous value. Count this trip once.'],
      [9,1,'return trips','The loop has stopped because nobody is waiting. Give back the trip count.']
    ],
    divide:[
      [3,1,'trips = people // seats','The // operator divides and rounds down. This counts only full trips.'],
      [4,1,'if people % seats != 0:','The % operator finds a remainder. Here != 0 checks whether any riders are still waiting.'],
      [5,2,'trips += 1  # Last partial boat','Add one trip to take the smaller last group.'],
      [7,1,'return trips','Return the total number of trips, including the last boat if it was needed.']
    ],
    branch:[
      [3,1,'if h >= 120:','The >= test means greater than or equal to. A height of exactly 120 passes.'],
      [4,2,'return True  # May ride','True is the Python value for yes. Return it now to finish the function.'],
      [6,1,'return False  # Too short','Only a height below 120 reaches this line. False is the Python value for no.']
    ],
    count:[
      [3,1,'row = 1  # First row','Start with the first row. It holds one star.'],
      [4,1,'sum = 0','Before lighting the stairs, the total number of stars is zero.'],
      [5,1,'while row <= n:','Repeat while row is less than or equal to n. Include the last row.'],
      [6,2,'sum += row','Add the stars in this row to the running total. The += sign stores the new sum.'],
      [7,2,'row += 1','Move to the next row before checking the loop again.'],
      [9,1,'return sum','The loop has finished. Return the total number of stars.']
    ],
    pair:[
      [3,1,'return n * (n + 1) // 2  # Half the rectangle','Multiply the height by the width of the two joined staircases. Divide by two using // to return a whole count. The product is always even.']
    ],
    flags:[
      [3,1,'ways = 1  # One empty line','There is one way to arrange no flags. Starting at zero would leave every later product at zero.'],
      [4,1,'i = 1','Start with the first flag.'],
      [5,1,'while i <= n:','Repeat until all n flags have had a turn. With no flags, skip the loop.'],
      [6,2,'ways *= i','The *= sign multiplies and stores the result. Flag i can go in i places in each previous arrangement.'],
      [7,2,'i += 1','Add one to i to work on the next flag.'],
      [9,1,'return ways','Return the count of different orders. This product is called n factorial and is written n!.']
    ],
    socks:[
      [3,1,'spare = n % 2  # Left over','The % sign finds the remainder. After making pairs, either zero or one sock is left.'],
      [4,1,'return spare == 0','The == sign compares values. Return True if all socks are paired and False if one is left over.']
    ],
    robot:[
      [3,1,'pieces = body + arms  # All parts','Add the two groups and store the total under the name pieces.'],
      [4,1,'return pieces','Give back the number of parts for the whole robot.']
    ],
    seeds:[
      [3,1,'total = seeds  # Start here','The single equals sign stores the starting seed count in total.'],
      [4,1,'total += more','This is short for total = total + more. Add the new seeds to the old count.'],
      [5,1,'return total','Give back the updated seed count.']
    ],
    share:[
      [3,1,'each = cookies // friends','The // operator divides and rounds down. It counts the whole cookies each friend gets. The number of friends must be positive.'],
      [4,1,'extra = cookies % friends  # Left over','The % operator finds the remainder. This counts the cookies left after equal shares.'],
      [5,1,'return extra','Return the number of leftover cookies.']
    ]
  };
  function digits(id){
    const counting=id==='digits',odd=id==='odd',largest=id==='largest',palin=id==='palin';
    const key=counting||odd?'count':largest?'best':'rev';
    return [
      [3,1,'left = n  # Work on a copy','Work with left so the original number n stays unchanged.'],
      [4,1,key+' = 0',largest?'Zero is the smallest possible digit. Try it as our first candidate.':key==='rev'?'Start with zero before adding any digits to the reversed number.':'Start at zero before counting any digits.'],
      ...(counting?[
        [5,1,'if n == 0:','The loop reads positive numbers. Check zero separately.'],
        [6,2,'return 1','We write 0 using one digit. Return 1 immediately.']
      ]:[]),
      [counting?8:5,1,'while left > 0:','Repeat the indented steps while there is still a positive part of the number to read.'],
      ...(odd?[[6,2,'if (left % 10) % 2 != 0:','First find the last digit with % 10. Then use % 2 to see whether it leaves a remainder after making pairs.']]:[]),
      counting||odd?[odd?7:9,odd?3:2,'count += 1',odd?'An odd digit passed the test. Add one to the count.':'Add one to count for the digit about to be removed.']:
        largest?[6,2,'best = max(best, left % 10)','The % 10 operation gives the last digit. The max function keeps the larger of that digit and the best one seen so far.']:
        [6,2,'rev = rev * 10 + left % 10','Multiply by 10 to make room on the right. The remainder left % 10 fills that place with the last digit.'],
      [counting?10:odd?9:7,2,'left //= 10  # Drop one digit','This means left = left // 10. Dividing a positive whole number by 10 and rounding down removes its last digit.'],
      [counting?12:odd?11:9,1,'return '+(palin?'n == rev':key),palin?'Compare the original number with the reversed number. Return True if they match and False otherwise.':'All digits have been checked. Give back the value stored in '+key+'.']
    ];
  }
  function arrays(id){
    if(id==='flip')return [
      [3,1,'left = 0  # First portrait','In Python, the first list position is 0. Start left there.'],
      [4,1,'right = len(arr) - 1','The len function counts the portraits. Subtract one to find the last valid position.'],
      [5,1,'while left < right:','Swap only while the two positions are different and have not yet crossed.'],
      [6,2,'temp = arr[left]','Save the left portrait under the name temp before replacing it.'],
      [7,2,'arr[left] = arr[right]','Copy the right portrait to the left. For a moment, both ends hold the same portrait.'],
      [8,2,'arr[right] = temp','Restore the saved portrait on the right to finish this swap.'],
      [9,2,'left += 1','Move the left position one place to the right.'],
      [10,2,'right -= 1','Subtract one to move the right position one place to the left.'],
      [12,1,'return arr','Return the same list. We changed its contents in place without making a new list.']
    ];
    const sorted=id==='sorted',odd=id==='oddArray';
    return [
      ...(sorted?[]:[[3,1,odd?'count = 0':'sum = 0',odd?'Start the score at zero before the first ball.':'Start the total at zero before reading any purses.']]),
      [sorted?3:4,1,sorted?'i = 1  # Second stone':'i = 0  # First position',sorted?'Start at position 1 so there is a previous stone at position 0.':'Start at position 0, the first place in the list.'],
      [sorted?4:5,1,'while i < len(arr):','The len function counts list items. Check that i is smaller than this count before reading arr[i].'],
      ...(sorted?[
        [5,2,'if arr[i - 1] > arr[i]:','Compare the previous stone with this one. Equal heights are allowed, so only a strict drop passes the test.'],
        [6,3,'return False','One drop proves the list is out of order. Stop here.']
      ]:odd?[
        [6,2,'if arr[i] % 2 != 0:','Take the remainder after dividing by 2. The != sign means different from. A nonzero remainder means this number is odd.'],
        [7,3,'count += 1','Score one point for this odd number.']
      ]:[[6,2,'sum += arr[i]','Add the number of coins in the current purse to the total.']]),
      [sorted?8:odd?9:7,2,'i += 1','Increase i by one to move to the next position.'],
      [sorted?10:odd?11:9,1,'return '+(sorted?'True':odd?'count':'sum'),sorted?'No drop was found. A list with a single stone reaches this line too.':'All positions have been visited. Return the final '+(odd?'score.':'total.')]
    ];
  }

  // Each expression writes one cell. Keeping this as a single print
  // preserves the step boundaries, including cells that contain spaces.
  const star=["'*'",'Print one star. Quotation marks make it a piece of text.'];
  const column=['col','Print the current column number. The numbering restarts in every row.'];
  const letters=["chr(ord('A') + col - 1)",'ord gives the number for a character. Start with A, move ahead by col − 1, then use chr to convert that number back to a letter.'];
  const cells={
    p1:star,p2:star,p3:column,
    p4:['row','Print the row number. It stays the same for every parcel on this shelf.'],
    p5:star,p6:column,
    p7:["' ' if col <= n - row else '*'","Read the test after if. Print a blank for the first n − row positions. The choice after else prints a star everywhere else."],
    p8:["' ' if col < row else '*'",'Print a space for each column before row. The remaining positions get stars.'],
    p9:["' ' if col <= n - min(row, 2*n - row + 1) else '*'",'Use min to count the level from the nearer tip. Subtract it from n. This tells us how many spaces to leave before the stars.'],
    p10:star,
    p11:["str((row + col + 1) % 2)",'The remainder after division by 2 switches between 1 and 0. str turns each number into text.'],
    p12:["col if col <= row else 2*n - col + 1 if col > 2*n - row else ' '",'Use the column number on the left bank. Otherwise check the right bank and count in from the far edge. Put a space in the river between them.'],
    p13:["str((row - 1) * row // 2 + col)",'The first row − 1 rows hold (row − 1) × row // 2 tickets. Add col to get this ticket number. str turns it into text.'],
    p14:letters,p15:letters,
    p16:["chr(ord('A') + row - 1)",'ord finds the number for A. Move forward by row − 1 and use chr to print the matching letter. This entire row shares one letter.'],
    p17:["' ' if col <= n - row else chr(ord('A') + row - 1 - abs(n - col))",'Leave n − row spaces. The abs function gives the distance to column n. Move back that many letters from the centre letter. ord converts A to its code and chr converts the result back.'],
    p18:["chr(ord('A') + n - row + col - 1)",'Use ord to get the number for A. Advance by n − row for the first sign, then by col − 1 to reach this sign. chr turns the result back into a letter.'],
    p19:["'*' if min(col, 2*n - col + 1) <= max(n - row + 1, row - n) else ' '",'The min function counts positions from the nearer side. The max function gives the thickness of a curtain. Print stars within that thickness and spaces elsewhere.'],
    p20:["'*' if min(col, 2*n - col + 1) <= min(row, 2*n - row) else ' '",'The first min counts from the nearer side. The second min gives the wing width in this row. Print a star if the position fits inside a wing.'],
    p21:["'*' if row == 1 or row == n or col == 1 or col == n else ' '",'The word or means any one of these checks can succeed. Mark the outer edges with stars and fill the middle with spaces.'],
    p22:["str(1 + max(abs(n - row), abs(n - col)))",'Use abs to get each distance from the centre. The larger distance tells us which ring we are on. Add one for the centre, then turn the number into text with str.'],
    p23:["'R' if (row + col) % 2 == 0 else 'B'",'Add the two positions and find the remainder when dividing by 2. Print R for an even sum and B for an odd sum.'],
    p24:["'*' if row == col or row + col == n + 1 else ' '",'The first test follows one diagonal. The second follows the other. The word or means either test can put a star here, with just one star at the crossing.']
  };
  function pattern(lab,method){
    const [symbol,why]=cells[lab.id];
    const gap=lab.spaced?"('' if col == 1 else ' ') + ":'';
    const explainGap=lab.spaced?' Use empty text at the first position and add one space before every later value.':'';
    const bound=lab.limit.replace('Math.min','min').replace('2*n-row+1','2*n - row + 1');
    return program(method.lines.length,'pattern','n','Define a function that prints a picture of size n. The indentation shows which steps belong to each loop.',[
      [3,1,'row = 1  # Top row','Use a counter called row. The top line of the picture is row 1.'],
      [4,1,'while row <= '+lab.rows+':',method.lines[3].why],
      [5,2,'col = 1  # Restart each row','Begin every new row at column 1, the leftmost position.'],
      [6,2,'while col <= '+bound+':',method.lines[5].why.replace('Math.min','min')],
      [7,3,"print("+gap+symbol+", end='')",why+explainGap+" The end='' option keeps the next print on this line."],
      [8,3,'col += 1','Move one position to the right and check if another symbol fits.'],
      [10,2,'print()  # Finish the row','This print has no text. It ends the current line so the next symbol starts a new one.'],
      [11,2,'row += 1','Advance to the next row, then check the outer loop again.'],
      [13,1,'return','Stop after the final row. The picture has already been printed, so no value needs to be returned.']
    ]);
  }
  function get(lab,methodId){
    if(!lab)return search(methodId);
    const method=lab.methods.find(m=>m.id===methodId);
    if(lab.collection==='pattern')return pattern(lab,method);
    const isArray=lab.collection==='arrays';
    const args=isArray?'arr':lab.fields.map(f=>f[0]).join(', ');
    const body=isArray?arrays(lab.id):lab.collection==='digits'?digits(lab.id):basics[methodId];
    const intro=isArray?'Define solve with one input, a list named arr. Python counts list positions from 0.':
      'The word def defines a function named solve. The names in parentheses hold its inputs. The indented steps run when you call solve.';
    return program(method.lines.length,'solve',args,intro,body);
  }
  return {get};
})();
if(typeof module!=='undefined')module.exports=EarlyPython;
