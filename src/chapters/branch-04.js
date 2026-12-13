'use strict';
const {branch}=require('../../compiler/branch.js');
module.exports=[
branch(14,'Each phone key from 2 through 9 has letters. Return all messages made by taking one letter per key. The keypad goes from abc on 2 to wxyz on 9.',
 ['The message keypad','Kit presses one key per letter. Pip tries every letter behind that key and reads the full message when the last key lights up.','letter','path','letter'],
 ['Map each digit to its keypad letters.','Pick one letter for this position and move to the next key.','Save the message at full length. Return and replace the last chosen letter.'],
 'Keys 7 and 9 have four letters. Use the actual group length.',
 'Manually nesting loops fixes the message length. One recursive call per key handles different lengths and visits only legal prefixes.',
 'O(n × 4ⁿ) worst case. Up to four choices per digit and n letters to copy per answer.','O(n) beyond the answers for the path and waiting calls.',
 `static String[] solve(String digits) {
    String[] keys = {"", "", "abc", "def", "ghi", "jkl", "mno", "pqrs", "tuv", "wxyz"};
    ArrayList<String> out = new ArrayList<>();
    dial(digits, keys, 0, new char[digits.length()], out);
    return out.toArray(new String[0]);
}

static void dial(String digits, String[] keys, int i, char[] path, ArrayList<String> out) {
    if (i == digits.length()) {
        out.add(new String(path));
        return;
    }
    String choices = keys[digits.charAt(i) - '0'];
    for (int j = 0; j < choices.length(); j++) {
        path[i] = choices.charAt(j);
        dial(digits, keys, i + 1, path, out);
    }
}`,
 [[['23'],['ad','ae','af','bd','be','bf','cd','ce','cf'],'Three first letters each have three endings.'],[['7'],['p','q','r','s'],'Key 7 has four letters.']],
 ['How many messages can 79 make?','16','8','9','Each of four first letters can pair with four endings.'],
 'Use one to three digits from 2 through 9.',([s])=>/^[2-9]{1,3}$/.test(s)),
branch(15,'Cut a string into pieces that each read the same forward and backward. Return every valid way to cut it.',
 ['The mirror ribbon shop','Kit stretches a letter ribbon between two mirrors. When the letters from each end agree, Pip cuts that piece and repeats on the rest.','letter','word','letter'],
 ['Choose a possible end for the first piece.','Compare the two ends and move inward. Skip this cut if any pair differs.','Keep a valid piece and explore the suffix after it. Save the whole cut list when no ribbon remains.'],
 'A valid first piece is not a complete answer. Every remaining letter needs a place in a valid piece.',
 'Trying every cut pattern then checking all pieces can repeat bad starts. Check before continuing. A table of palindrome answers can speed up repeated checks at the cost of O(n²) memory.',
 'O(n² × 2ⁿ) is an upper bound. There are up to 2ⁿ cut patterns, and each level can test a range of ends with character scans.',
 'O(n) working space beyond answers. Pieces on a single path cover at most n characters and there are at most n calls.',
 `static String[][] solve(String word) {
    ArrayList<String[]> out = new ArrayList<>();
    cut(word, 0, new String[word.length()], 0, out);
    return out.toArray(new String[0][]);
}

static void cut(String word, int start, String[] path, int size, ArrayList<String[]> out) {
    if (start == word.length()) {
        out.add(Arrays.copyOf(path, size));
        return;
    }
    for (int end = start; end < word.length(); end++) {
        if (mirror(word, start, end)) {
            path[size] = word.substring(start, end + 1);
            cut(word, end + 1, path, size + 1, out);
            path[size] = null; // Undo this cut.
        }
    }
}

static boolean mirror(String s, int left, int right) {
    while (left < right) {
        if (s.charAt(left) != s.charAt(right)) {
            return false;
        }
        left++;
        right--;
    }
    return true;
}`,
 [[['aab'],[['a','a','b'],['aa','b']],'The two a letters may stay together.'],[['z'],[['z']],'A single letter mirrors itself.']],
 ['Can aba be one piece?','Yes','No, only even lengths work','No, every letter must match all others','The matching outer letters leave one middle letter.'],
 'Use 1 to 5 lowercase letters.',([s])=>/^[a-z]{1,5}$/.test(s)),
branch(16,'Can you spell word by moving between side-by-side cells? Move up, down, left or right. Never reuse a cell on the same path.',
 ['The letter garden','Kit hops between flowers to spell a name. Pip folds each visited flower shut, then opens it again when Kit backs out of a path.','flower','board','flower'],
 ['Try every cell as the starting point.','Reject a cell outside the board or with the wrong next letter. Temporarily mark the matched flower.','Search its four neighbours for the next letter. Restore the flower before returning.'],
 'Restore the cell even when a branch fails. Another path may need it.',
 'Exploring all paths before checking letters wastes time. Stop on the first mismatch and never revisit a marked cell.',
 'O(r × c × 4ᴸ) is a loose upper bound. There are r × c starting cells and at most four directions per letter of the length L word.',
 'O(L) for waiting calls. Temporary marks use the original board.',
 `static boolean solve(char[][] board, String word) {
    for (int r = 0; r < board.length; r++) {
        for (int c = 0; c < board[0].length; c++) {
            if (step(board, word, 0, r, c)) {
                return true;
            }
        }
    }
    return false;
}

static boolean step(char[][] board, String word, int i, int r, int c) {
    if (r < 0 || c < 0 || r >= board.length || c >= board[0].length) {
        return false;
    }
    char here = board[r][c];
    if (here != word.charAt(i)) {
        return false;
    }
    if (i + 1 == word.length()) {
        return true;
    }
    board[r][c] = '#'; // Mark this flower.
    boolean ok = step(board, word, i + 1, r + 1, c)
        || step(board, word, i + 1, r, c + 1)
        || step(board, word, i + 1, r - 1, c)
        || step(board, word, i + 1, r, c - 1);
    board[r][c] = here;
    return ok;
}`,
 [[[[['a','b'],['d','c']],'abc'],true,'Move right, then down.'],[[[['a','b']],'aba'],false,'The first a cannot be reused.']],
 ['Can Kit move diagonally?','No','Yes','Only at the first letter','The permitted cells share a side.'],
 'Use a rectangular board of up to 3 by 3 single letters. Try a word of 1 to 4 letters.',([a,s])=>a.length>=1&&a.length<=3&&a[0].length>=1&&a[0].length<=3&&a.every(r=>r.length===a[0].length&&r.every(c=>/^[a-z]$/i.test(c)))&&/^[a-z]{1,4}$/i.test(s)),
branch(17,'Place n queens on an n by n board, one per row. They cannot share columns or diagonals. Return every board using Q for a queen and . for an empty square.',
 ['Spotlights on the chess stage','Kit places one performer per row. Pip checks the vertical and diagonal beams. If every spot is lit, Kit moves the previous performer and tries again.','spotlight','board','lamp'],
 ['Work one row at a time. Try each column.','Reject an occupied column or either occupied diagonal. Mark the three lines and place a queen.','Explore the next row. Undo the marks when returning. Save a copy when every row is filled.'],
 'A downward diagonal can have a negative row minus column. Add n − 1 to make a valid array position.',
 'Trying all board squares repeatedly tests many impossible rows. One queen per row and three marking tables rule out conflicts in constant time.',
 'O(n × n! + s × n²) as an upper bound. Distinct columns leave at most factorially many arrangements with n checks per partial row. Each of s results copies a board.',
 'O(n²) beyond results for the board. The calls and line markers use O(n).',
 `static String[][] solve(int n) {
    char[][] board = new char[n][n];
    for (int i = 0; i < n; i++) {
        Arrays.fill(board[i], '.');
    }
    ArrayList<String[]> out = new ArrayList<>();
    place(board, 0, new boolean[n], new boolean[2*n], new boolean[2*n], out);
    return out.toArray(new String[0][]);
}

static void place(char[][] board, int r, boolean[] used, boolean[] up, boolean[] down, ArrayList<String[]> out) {
    int n = board.length;
    if (r == n) {
        String[] copy = new String[n];
        for (int i = 0; i < n; i++) {
            copy[i] = new String(board[i]);
        }
        out.add(copy);
        return;
    }
    for (int c = 0; c < n; c++) {
        int a = r + c;
        int b = r - c + n - 1;
        if (used[c] || up[a] || down[b]) {
            continue;
        }
        board[r][c] = 'Q';
        used[c] = up[a] = down[b] = true;
        place(board, r + 1, used, up, down, out);
        used[c] = up[a] = down[b] = false;
        board[r][c] = '.';
    }
}`,
 [[[4],[['.Q..','...Q','Q...','..Q.'],['..Q.','Q...','...Q','.Q..']],'Only two arrangements keep every line clear.'],[[1],[['Q']],'One queen needs just one square.'],[[2],[],'Both other-row squares are under attack.']],
 ['Why clear the three marks on return?','The next choice must start with the old board','To remove all earlier queens','To count rows','Each choice is temporary until a full board is found.'],
 'Choose n from 1 to 4.',([n])=>n>=1&&n<=4)
];
