// DAY 1: DSA BASICS + WHILE LOOPS + GUARD `if` (JAVASCRIPT)

// 1. WHAT / WHY / WHERE / BIG-O (IN 4 SIMPLE LINES)
// - Data Structure = HOW you store data (Array, Map, Set, Stack, Queue).
// - Algorithm      = STEP-BY-STEP recipe to solve the problem.
// - Why it matters = Fast code works for 10 items AND 10 million items.
// - Big-O (Speed):
//     O(1)     = 1 instant step (math formula, arr[0])
//     O(log n) = Cuts input by dividing each turn (n / 10 or n / 2)
//     O(n)     = 1 loop (or 2 SEPARATE loops: n + n -> O(n))
//     O(n^2)   = Loop INSIDE a loop (n * n -> O(n^2))

// 2. HOW A `while` LOOP WORKS (THE 3 PARTS)
// Example: Print numbers 1 to 3

let i = 1;           // PART 1 (START): create counter OUTSIDE loop
while (i <= 3) {     // PART 2 (CHECK): keep going while i is 1, 2, or 3
  console.log(i);
  i++;               // PART 3 (CHANGE): move closer to stopping!
}
// Output: 1, 2, 3
// If you forget `i++`, `i` stays 1 forever -> INFINITE LOOP!

// 3. PROBLEM 1: SUM NUMBERS FROM 1 TO n (USING `while` vs FORMULA)
// Example: n = 5 -> 1 + 2 + 3 + 4 + 5 = 15

// WAY A: `while` loop -> Time: O(n), Space: O(1)
function sumUsingWhile(n) {
  let total = 0;     // OUTSIDE loop: remembers running total
  let num = 1;       // PART 1 (START)

  while (num <= n) { // PART 2 (CHECK)
    total = total + num;
    num++;           // PART 3 (CHANGE)
  }

  return total;
}

// WAY B: Math formula -> Time: O(1), Space: O(1) (No loop needed!)
function sumFast(n) {
  return (n * (n + 1)) / 2;
}

console.log("Sum (while):", sumUsingWhile(5)); // 15
console.log("Sum (fast):", sumFast(5));        // 15

// 4. DIGIT TOOLKIT (MEMORIZE THESE 2 LINES)
// For any number like 4829:
// 1. READ last digit -> 4829 % 10             = 9
// 2. CHOP last digit -> Math.floor(4829 / 10) = 482

// 5. PROBLEM 2: COUNT DIGITS USING `while`
// Why `while`? We don't know if n has 2 digits or 10 digits.
// We just keep chopping until n becomes 0.
// Time: O(log n) because n shrinks by /10 every turn | Space: O(1)

function countDigits(n) {
  if (n === 0) return 1;      // GUARD CLAUSE: fixes n = 0 (see Section 7)

  let count = 0;              // OUTSIDE loop: remembers total digits

  // PART 1 (START): `n` is already given as input (e.g., 4829)
  while (n > 0) {             // PART 2 (CHECK): stop when n hits 0
    n = Math.floor(n / 10);   // PART 3 (CHANGE): chop off last digit
    count++;                  // Count that 1 digit was chopped
  }

  return count;
}

// DRY RUN for n = 4829:
// Turn 1: n = 4829 -> chop -> n = 482, count = 1
// Turn 2: n = 482  -> chop -> n = 48,  count = 2
// Turn 3: n = 48   -> chop -> n = 4,   count = 3
// Turn 4: n = 4    -> chop -> n = 0,   count = 4 -> n > 0 is FALSE -> STOP!

console.log("Digit count:", countDigits(4829)); // 4

// 6. PROBLEM 3: REVERSE A NUMBER USING `while` (4829 -> 9284)
// Logic:
// 1. Grab last digit with `% 10`
// 2. Push old reversed digits left (`rev * 10`) and add the new digit
// 3. Chop last digit from `n` with `Math.floor(n / 10)`
// Time: O(log n) | Space: O(1)

function reverseNumber(n) {
  // NO `if` NEEDED at the start: if n = 0, loop skips and returns 0 (already right!)
  let rev = 0;                // OUTSIDE loop: builds the reversed number

  while (n > 0) {             // Keep going while digits remain
    let digit = n % 10;       // Step 1: Read last digit
    rev = rev * 10 + digit;   // Step 2: Attach digit to the right of `rev`
    n = Math.floor(n / 10);   // Step 3: Chop last digit (CHANGE so loop stops)
  }

  return rev;
}

// DRY RUN for n = 4829:
// Turn 1: digit = 9 | rev = 0*10 + 9   = 9    | n = 482
// Turn 2: digit = 2 | rev = 9*10 + 2   = 92   | n = 48
// Turn 3: digit = 8 | rev = 92*10 + 8  = 928  | n = 4
// Turn 4: digit = 4 | rev = 928*10 + 4 = 9284 | n = 0 -> STOP!

console.log("Reversed:", reverseNumber(4829)); // 9284

// 7. IS AN `if` AT THE START MANDATORY? (GUARD CLAUSE RULE)
// - NO, starting with an `if` is NOT mandatory.
// - Only add an `if` at the top when a special input (like 0 or [])
//   would make your normal loop return the WRONG answer.
//
// - EXAMPLES:
//   * `countDigits(0)` -> NEEDS `if (n === 0) return 1;`
//     (Without it, the loop skips and returns 0, which is WRONG—0 has 1 digit.)
//   * `reverseNumber(0)` -> Does NOT need an `if`
//     (Loop skips and returns 0, which is ALREADY RIGHT.)
//
// - 3-STEP HABIT:
//   1. Write your normal loop first.
//   2. Mentally test tricky inputs like `0` or `[]`.
//   3. Add a starting `if` ONLY if one of those inputs breaks your answer.