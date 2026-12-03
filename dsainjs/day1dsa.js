// DAY 1: DSA FOUNDATIONS + WHILE LOOPS

// 1. WHAT IS DSA? (UNDERSTAND THIS FIRST)
//
// Imagine you have 100 toys.
//
// You need:
// 1. A place to store your toys.
// 2. A method to find a particular toy.
//
// DATA STRUCTURE:
// A way to organise and store information.
//
// Examples:
// Array  = Stores multiple values in order.
// Object = Stores information using key-value pairs.
// Set    = Stores unique values.
// Map    = Stores key-value pairs.
// Stack  = Last In, First Out (LIFO).
// Queue  = First In, First Out (FIFO).
//
// ALGORITHM:
// A step-by-step method to solve a problem.
//
// Example:
// Problem: Find the biggest number.
//
// Steps:
// 1. Take the first number.
// 2. Assume it is the biggest.
// 3. Compare it with the next number.
// 4. If the next number is bigger, update your answer.
// 5. Continue until all numbers are checked.
//
// DSA = DATA STRUCTURE + ALGORITHM
//
// WHY DO WE LEARN DSA?
//
// Imagine two people searching for a name:
//
// Person A checks 1,000 names one by one.
// Person B uses an organised system to find it quickly.
//
// Both get the answer.
// But Person B uses a more efficient approach.
//
// That is the purpose of DSA!

// 2. WHAT IS BIG-O NOTATION?
//
// Big-O tells us how the amount of work grows
// when the input becomes bigger.
//
// Imagine:
// n = Number of items.
//
// O(1) = CONSTANT TIME
// Example: Accessing an array element.
//
// arr[0]
//
// Whether the array has 10 or 10 lakh elements,
// accessing arr[0] takes a constant number of operations.
//
// O(log n) = LOGARITHMIC TIME
// Example: Binary Search.
//
// Imagine searching in 100 numbers.
// Each step removes half of the remaining possibilities.
//
// 100 -> 50 -> 25 -> 12 -> 6 -> 3 -> 1
//
// Less work as the search area becomes smaller.
//
// O(n) = LINEAR TIME
// Example: One loop.
//
// 5 numbers  = approximately 5 iterations.
// 100 numbers = approximately 100 iterations.
//
// If you have TWO SEPARATE loops:
//
// First loop:  n operations.
// Second loop: n operations.
//
// Total = 2n operations.
//
// Big-O ignores constant multipliers.
//
// Therefore: O(2n) = O(n).
//
// O(n²) = QUADRATIC TIME
// Example: One loop inside another loop.
//
// If the array has 5 elements:
//
// Outer loop = 5 times.
// Inner loop = approximately 5 times per outer iteration.
//
// Total = 5 x 5 = 25 operations.
//
// If n = 100:
//
// Approximately 100 x 100 = 10,000 operations.
//
// IMPORTANT:
// Big-O describes how work grows, not the exact
// number of seconds a program takes.
//
// 3. WHAT IS A WHILE LOOP?
// Imagine you want to count from 1 to 5.
// You need three things:
// 1. START: Where should counting begin?
// 2. CONDITION: When should counting continue?
// 3. CHANGE: How should counting move forward?
//
// These three things control a while loop.

let i = 1;             // START: Begin from 1.

while (i <= 5) {       // CONDITION: Continue while i is <= 5.

    console.log(i);    // WORK: Print the current number.

    i++;               // CHANGE: Increase i by 1.
}

// OUTPUT:
// 1
// 2
// 3
// 4
// 5
// HOW DOES THE COMPUTER THINK?
// Check 1 <= 5? YES -> Print 1 -> Increase i to 2.
// Check 2 <= 5? YES -> Print 2 -> Increase i to 3.
// Check 3 <= 5? YES -> Print 3 -> Increase i to 4.
// Check 4 <= 5? YES -> Print 4 -> Increase i to 5.
// Check 5 <= 5? YES -> Print 5 -> Increase i to 6.
// Check 6 <= 5? NO  -> STOP.

// IMPORTANT:
// The condition is checked BEFORE every iteration.
// If you forget i++, the value never changes.
// The condition remains true forever.
// This is called an INFINITE LOOP.
//
// TIME COMPLEXITY: O(n)
// SPACE COMPLEXITY: O(1)
// Why?
// The loop runs n times.
// We only use one counter variable.

// 4. PROBLEM 1: SUM NUMBERS FROM 1 TO n
//
// PROBLEM:
// Find the sum of all numbers from 1 to n.
//
// Example:
// n = 5
//
// Answer = 1 + 2 + 3 + 4 + 5
// Answer = 15
//
// THINK BEFORE CODING:
//
// What do we need?
// 1. A variable to store the answer.
// 2. A variable to track the current number.
// 3. A loop to visit every number.
//
// WHY total = 0?
// Because we need a starting point for addition.
//
// WHY num = 1?
// Because we are adding numbers starting from 1.

function sumUsingWhile(n) {

    let total = 0;  // Stores the running sum.
    let num = 1;    // Starts counting from 1.

    while (num <= n) {

        total = total + num;

        num++;
    }

    return total;
}

console.log(sumUsingWhile(5)); // 15

//DRY RUN:

// num = 1 -> total = 0 + 1 = 1
// num = 2 -> total = 1 + 2 = 3
// num = 3 -> total = 3 + 3 = 6
// num = 4 -> total = 6 + 4 = 10
// num = 5 -> total = 10 + 5 = 15
//
// num = 6 -> Condition FALSE -> STOP.
//
// FINAL ANSWER = 15
//
// TIME: O(n)
// SPACE: O(1)
//
//
// ANOTHER WAY: MATHEMATICAL FORMULA
//
// Formula:
// n * (n + 1) / 2
//
// Example:
// 5 * (5 + 1) / 2
// 5 * 6 / 2
// 30 / 2 = 15
//
// WHY IS THIS FASTER?
//
// The loop visits every number.
// The formula calculates the answer directly.
//
// We don't need to visit all the numbers.

// TIME: O(1)
// SPACE: O(1)

function sumFast(n) {

    return (n * (n + 1)) / 2;

}

console.log(sumFast(5)); // 15

// DSA LESSON:
// Sometimes the same problem has multiple solutions.
// Our job is not just to find an answer.
// Our job is to find an efficient way to find that answer.
// NOTE: These examples assume n is a non-negative integer.

// 5. UNDERSTANDING % AND Math.floor()
// These two operations are extremely important.
// They help us break a number into individual digits.
// Imagine:
// n = 4829
// % 10 = GIVES THE LAST DIGIT.
// 4829 % 10 = 9
// / 10 + Math.floor() = REMOVES THE LAST DIGIT.
// Math.floor(4829 / 10) = 482

// WHY?
// 4829 / 10 = 482.9
// Math.floor() removes the decimal portion.
// Result = 482
// REMEMBER:
// n % 10                 -> READ LAST DIGIT.
// Math.floor(n / 10)     -> REMOVE LAST DIGIT.

// PRACTICE:
// 123 % 10 = 3
// 123 / 10 = 12.3
// Math.floor(123 / 10) = 12
// 567 % 10 = 7
// Math.floor(567 / 10) = 56
// 891 % 10 = 1
// Math.floor(891 / 10) = 89
// You will use this technique in many DSA problems!

// 6. PROBLEM 2: COUNT THE NUMBER OF DIGITS
// PROBLEM:
// Count how many digits are present in a number.
// Example:
// n = 4829
// Answer = 4
// THINK:
// How can we count digits?
// Every time we remove the last digit,
// we increase our counter by 1.
// 4829 -> 482 -> 48 -> 4 -> 0
// We removed 4 digits.
// WHY WHILE?
// We don't know how many digits the number contains.
// So we continue until the number becomes 0.

function countDigits(n) {

    // SPECIAL CASE:
    // Zero itself contains one digit.
    if (n === 0) {
        return 1;
    }

    n = Math.abs(n);

    let count = 0;

    while (n > 0) {

        n = Math.floor(n / 10);

        count++;
    }

    return count;
}

console.log(countDigits(4829)); // 4
console.log(countDigits(123));  // 3
console.log(countDigits(7));    // 1
console.log(countDigits(0));    // 1
console.log(countDigits(-123)); // 3

// DRY RUN: n = 4829

// START:
// n = 4829
// count = 0

// ROUND 1:
// 4829 / 10 = 482.9
// Math.floor() = 482
// count = 1

// ROUND 2:
// 482 / 10 = 48.2
// Math.floor() = 48
// count = 2

// ROUND 3:
// 48 / 10 = 4.8
// Math.floor() = 4
// count = 3

// ROUND 4:
// 4 / 10 = 0.4
// Math.floor() = 0
// count = 4

// CHECK:
// n > 0?
// 0 > 0 = FALSE

// STOP.

// ANSWER = 4

// TIME: O(log10 n)
// SPACE: O(1)

// WHY O(log n)?

// Every iteration divides the number by 10.
// The number becomes smaller very quickly.

// We are not checking every possible number.
// We are removing one digit at a time.

// Note: O(log10 n) is commonly written as O(log n).

// 7. PROBLEM 3: REVERSE A NUMBER

// PROBLEM:
// Reverse the digits of a number.

// Example:
// n = 4829
// Answer = 9284

// THINK:

// We already know how to:
// 1. Get the last digit.
// 2. Remove the last digit.

// But how do we build the reversed number?

// Imagine you are building a number using LEGO blocks.

// First digit: 9
// Second digit: 92
// Third digit: 928
// Fourth digit: 9284

// FORMULA:
// rev = rev * 10 + digit
// WHY rev * 10?
// Because multiplying by 10 moves existing digits
// one position to the left.
// Example:
// rev = 9
// 9 * 10 = 90
// 90 + 2 = 92
// We successfully added 2 to the right side.

function reverseNumber(n) {

    let sign = n < 0 ? -1 : 1;

    n = Math.abs(n);

    let rev = 0;

    while (n > 0) {

        let digit = n % 10;

        rev = rev * 10 + digit;

        n = Math.floor(n / 10);
    }

    return rev * sign;
}

console.log(reverseNumber(4829));  // 9284
console.log(reverseNumber(123));   // 321
console.log(reverseNumber(500));   // 5
console.log(reverseNumber(0));     // 0
console.log(reverseNumber(-123));  // -321

// DRY RUN: n = 4829

// START:
// rev = 0
// n = 4829

// ROUND 1:
// digit = 4829 % 10 = 9
// rev = 0 * 10 + 9 = 9
// n = 482

// ROUND 2:
// digit = 482 % 10 = 2
// rev = 9 * 10 + 2 = 92
// n = 48

// ROUND 3:
// digit = 48 % 10 = 8
// rev = 92 * 10 + 8 = 928
// n = 4

// ROUND 4:
// digit = 4 % 10 = 4
// rev = 928 * 10 + 4 = 9284
// n = 0

// CHECK:
// n > 0?
// 0 > 0 = FALSE

// STOP.

// FINAL ANSWER = 9284

// TIME: O(log n)
// SPACE: O(1)

// IMPORTANT:
// Reversing 120 gives 21, not 021.
// Leading zeroes are not stored in a normal number.

// Also, JavaScript Numbers have a maximum safe integer.
// For very large numbers, additional overflow/precision
// handling is necessary.


// 8. WHAT IS A GUARD CLAUSE?
//
// A guard clause checks a special condition before
// executing the main logic.
//
// Example:
//
// if (n === 0) {
//     return 1;
// }

// WHY DO WE NEED IT?

// Because our normal logic might not handle
// every possible input correctly.

// EXAMPLE 1: COUNT DIGITS

// countDigits(0)

// Without a guard clause:

// n = 0
// while (n > 0) -> FALSE
// count = 0

// But zero has ONE digit.
// Therefore, we need:

// if (n === 0) return 1;

// EXAMPLE 2: REVERSE NUMBER

// reverseNumber(0)

// rev = 0
// while (n > 0) -> FALSE
// return rev
// Answer = 0
// This is already correct.
// Therefore, no guard clause is needed.

// GOLDEN RULE:
// Don't blindly write if statements.
// First write your normal logic.
// Then test special inputs.
// Add a guard clause only when necessary.

// 9. THREE IMPORTANT DSA HABITS
//
// HABIT 1: UNDERSTAND THE INPUT

// Ask:
// What am I receiving?
// Is it a number, string, array or object?
// Can it be zero?
// Can it be negative?
// Can it be empty?

// HABIT 2: UNDERSTAND THE VARIABLES

// Every variable should have a purpose.

// total = Stores the answer.
// count = Counts something.
// i     = Tracks the current position.
// rev   = Builds a reversed number.
// digit = Temporarily stores the last digit.

// HABIT 3: DRY RUN BEFORE EXECUTING

// Don't just look at the final answer.

// Follow every iteration manually.

// Ask:
// What is the current value?
// Is the condition TRUE or FALSE?
// What changes after this iteration?
// When will the loop stop?
