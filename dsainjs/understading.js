// COMPLETE DSA LOGIC CHEAT CODE — THINKING & PATTERNS IN JS

// 1. SINGLE LOOP vs. INNER (NESTED) LOOP
// Ask: "Can I judge each item alone, or must I compare it with other items?"
//
// - USE 1 LOOP:
//   * Each item only interacts with a running value or its neighbor.
//   * Examples: sum, max, min, count evens, reverse array, move zeros.
//
// - USE 2 LOOPS (INNER LOOP):
//   * Every item must be compared against multiple other items.
//   * Examples: duplicates, unique values, pair sums, sorting, subarrays.

// 2. VARIABLE PLACEMENT: OUTSIDE vs. INSIDE THE LOOP
// Ask: "Should this value survive the whole run, or reset for every new item?"
//
// - OUTSIDE THE LOOP (Global Memory — survives all turns):
//   * Value builds up across the entire array.
//   * Examples: let sum = 0; let max = -Infinity; let result = []; let writeIndex = 0;
//   * BUG: Putting `let sum = 0` inside wipes the total on every turn.
//
// - INSIDE THE OUTER LOOP (Fresh Memory — resets for each arr[i]):
//   * Tracks the verdict ONLY for the current element arr[i].
//   * Examples: let isDuplicate = false; let count = 0;
//   * BUG: Putting `let isDuplicate = false` outside leaves it stuck at `true` forever.

// 3. WHERE TO START THE INNER LOOP (j)
// - j = 0 to arr.length - 1  (with `if (i !== j)`):
//   * Compares arr[i] against the ENTIRE array (skipping itself).
//   * Use for: frequency count, finding elements that appear only once.
//
// - j = i + 1 to arr.length - 1:
//   * Compares arr[i] ONLY against items AHEAD of it (no duplicate pairs).
//   * Use for: pair sums, checking if any duplicate exists.
//
// - j = 0 to result.length - 1  (or `j < writeIndex`):
//   * Compares arr[i] ONLY against ALREADY-KEPT items.
//   * Use for: removing duplicates while keeping original order.

// 4. `for` LOOP vs. `while` LOOP
// - USE `for`:
//   * You know the exact start, end, and step (index 0 to arr.length - 1).
//
// - USE `while`:
//   * You do NOT know how many turns it will take; stop based on a condition.
//   * Examples: two pointers (`while (left < right)`), digit extraction (`while (n > 0)`),
//     or shrinking a sliding window.

// 5. `break`, `continue`, AND `return`
// - `break` inside INNER loop:
//   * Stop inner loop immediately once you have the verdict (saves wasted checks).
//
// - `break` inside OUTER loop:
//   * Use ONLY when you need the FIRST match (omit when you need ALL matches).
//
// - `continue`:
//   * Skip ONLY the current turn and move to the next iteration (e.g. `if (i === j) continue;`).
//
// - `return` early inside a loop:
//   * Exits the ENTIRE function immediately (great for true/false checks like `isPalindrome`
//     or "return first match").

// 6. SAFE IN-PLACE ARRAY MUTATION (COMMON TRAPS!)
// - TRAP 1: `.push()` into the same array you are looping over up to `arr.length`.
//   * `arr.length` keeps growing -> INFINITE LOOP.
//
// - TRAP 2: `.splice(i, 1)` while looping forward (`i++`).
//   * Removing index `i` shifts the next item into index `i`, then `i++` SKIPS it.
//   * FIX A: Add `i--` right after `arr.splice(i, 1)`.
//   * FIX B: Loop backwards (`for (let i = arr.length - 1; i >= 0; i--)`).
//
// - BEST IN-PLACE PATTERN: `writeIndex` (Read/Write Pointers):
//   * Read with `i`, overwrite valid items at `arr[writeIndex]`, increment `writeIndex++`.
//   * Trim leftover tail at the end with `arr.length = writeIndex`.

// 7. TWO POINTERS (REPLACES NESTED LOOPS -> O(n) TIME, O(1) SPACE)
// Use two index variables instead of 2 nested loops when positions move smoothly:
//
// - OPPOSITE ENDS (`left = 0`, `right = arr.length - 1`, move inward):
//   * Use for: reverse array, palindrome check, pair sum in a SORTED array.
//   * Loop condition: `while (left < right)`.
//
// - SAME DIRECTION / SLOW & FAST (`writeIndex = 0`, `readIndex = 0`):
//   * `readIndex` scans every item; `writeIndex` tracks where the next valid item goes.
//   * Use for: move zeros to end, remove duplicates in-place, partition even/odd.

// 8. SLIDING WINDOW (CONTIGUOUS SUBARRAYS / SUBSTRINGS)
// Trigger words: "subarray", "substring", "consecutive", "window of size k".
//
// - Instead of recalculating the sum/count from scratch with an inner loop:
//   1. ADD the new item entering from the right (`arr[right]`).
//   2. REMOVE the old item leaving from the left (`arr[left]`), then `left++`.
// - Turns O(n * k) or O(n^2) into O(n).

// 9. OBJECT / `Map` / `Set` (THE "INNER LOOP KILLER")
// Ask: "Am I using an inner loop ONLY to search if an item exists or count it?"
// -> Replace the inner loop with a Hash Table (O(1) instant lookup):
//
// - USE `Set`:
//   * Only need YES/NO ("Have I seen this value before?").
//   * Examples: remove duplicates, check if any duplicate exists.
//
// - USE `Map` or Plain Object `{}`:
//   * Need KEY -> VALUE (frequency count, or value -> index).
//   * Examples: character/number frequency, first non-repeating item, Two Sum (`target - num`).
//
// - RULE: Trade O(n) extra space to drop time from O(n^2) down to O(n).

// 10. TRACKING MULTIPLE RUNNING VALUES (e.g., MAX & SECOND MAX)
// - NEVER initialize `max = 0` (fails if all numbers are negative like [-5, -2, -9]).
//   * Use `let max = -Infinity;` (and `let min = Infinity;`).
// - UPDATE IN ORDER (cascade old value down BEFORE overwriting):
//   * If `num > max`: first `secondMax = max;`, THEN `max = num;`.
// - SKIP DUPLICATES when finding second largest:
//   * `else if (num > secondMax && num !== max) { secondMax = num; }`

// 11. EDGE CASES CHECKLIST (TEST THESE AFTER WRITING LOGIC)
// 1. Empty input:         `[]` or `""`
// 2. Single element:      `[42]`
// 3. All identical:       `[5, 5, 5, 5]` (e.g., no valid `secondMax`)
// 4. Negative numbers:    `[-10, -3, -50]` (breaks `max = 0` assumptions)
// 5. Falsy values:        `0`, `""`, `false`
//    * BUG: `if (seen[0])` is false when value is `0`!
//    * FIX: Use `seen.has(x)` (Map/Set) or `Object.hasOwn(seen, x)` or `seen[x] !== undefined`.
// 6. Off-by-one bounds:
//    * Use `i < arr.length` (NOT `<=`).
//    * When comparing neighbors `arr[i]` and `arr[i + 1]`, stop at `i < arr.length - 1`.

// 12. QUICK PATTERN RECOGNITION TABLE (PROBLEM -> TOOL)
// - "Sum / Max / Min / Count"                -> 1 Loop + Outside Accumulator
// - "Reverse / Palindrome / Sorted Pair Sum" -> Two Pointers (Opposite Ends)
// - "In-place filter / Move zeros"           -> Two Pointers (Slow `writeIndex` + Fast `i`)
// - "Subarray / Substring / Consecutive"     -> Sliding Window (`left` + `right`)
// - "Frequency / First unique / Two Sum"     -> Object / `Map` (1-2 separate loops, O(n))
// - "Has duplicate / Unique set"             -> `Set` (O(n)) or Nested Loop (O(n^2), O(1) space)
// - "All pairs / Brute-force compare"        -> Nested Loop (`j = i + 1` or `j = 0`)

// 13. TIME & SPACE COMPLEXITY RULE OF THUMB
// - 1 Loop (or 2 SEPARATE loops one after another) -> O(n) Time
// - Loop INSIDE a loop                             -> O(n^2) Time
// - Cutting input in half each step (Binary Search)-> O(log n) Time
// - Built-in `.sort()`                             -> O(n log n) Time
// - Only a few variables (`i`, `sum`, `max`)       -> O(1) Space
// - Creating a new array / `Set` / `Map`           -> O(n) Space

// 14. THE 5-STEP LOGIC BLUEPRINT (DO THIS BEFORE CODING)
// 1. Lock the output shape:
//    - Single value (`max`, `boolean`), new array (`result = []`), or in-place (`writeIndex = 0`).
// 2. Pick the pattern:
//    - Alone = 1 loop | Opposite/in-place = 2 pointers | Contiguous = window
//    - Need lookup/count = Map/Set (fast) OR Nested loop (no extra space).
// 3. Place variables by lifetime:
//    - Survives whole run -> OUTSIDE loop | Resets per item -> INSIDE outer loop.
// 4. Dry-run 3-4 items on paper:
//    - Track `i`, `j` (or `left`, `right`), and every variable step by step.
// 5. Stress-test edge cases:
//    - Check `[]`, `[5]`, `[5, 5]`, negatives, and `0`.

// 15. EXAMPLE: BRUTE FORCE (INNER LOOP) vs. OPTIMAL (SET / IN-PLACE)

// A) Brute Force: Nested Loop — O(n^2) Time, O(n) Space
function removeDuplicatesNested(nums) {
  let unique = []; // OUTSIDE: survives whole run
  for (let i = 0; i < nums.length; i++) {
    let isDuplicate = false; // INSIDE: resets fresh for each nums[i]
    for (let j = 0; j < unique.length; j++) {
      if (nums[i] === unique[j]) {
        isDuplicate = true;
        break; // Stop inner loop early
      }
    }
    if (!isDuplicate) unique.push(nums[i]);
  }
  return unique;
}console.log(removeDuplicatesNested([10,20,30,10,20,40,50])) // [ 10, 20, 30, 50, 40 ]

// B) In-Place Write Pointer: No extra array — O(n^2) Time, O(1) Space
function removeDuplicatesInPlace(nums) {
  let writeIndex = 0; // OUTSIDE: tracks boundary of kept items
  for (let i = 0; i < nums.length; i++) {
    let isDuplicate = false;
    for (let j = 0; j < writeIndex; j++) {
      if (nums[i] === nums[j]) {
        isDuplicate = true;
        break;
      }
    }
    if (!isDuplicate) {
      nums[writeIndex] = nums[i];
      writeIndex++;
    }
  }
  nums.length = writeIndex; // Trim leftover tail
  return nums;
}
console.log(removeDuplicatesInPlace([10,20,30,50,40,30,20])) // [ 10, 20, 30, 50, 40 ]

// C) Optimal Hash Set: Kills the inner loop — O(n) Time, O(n) Space
function removeDuplicatesFast(nums) {
  let seen = new Set(); // OUTSIDE: O(1) lookup replaces inner loop
  let unique = [];
  for (let i = 0; i < nums.length; i++) {
    if (!seen.has(nums[i])) {
      seen.add(nums[i]);
      unique.push(nums[i]);
    }
  }
  return unique;
}
console.log(removeDuplicatesInPlace([10,20,30,20,10,40])) // [10,20,30,40]