# DAY 1: DSA FUNDAMENTALS + WHILE LOOPS + GUARD IF (PYTHON)

# 1. WHAT IS DSA? (UNDERSTAND THE FOUNDATION)

# Imagine you have 100 books.

# QUESTION: How will you arrange them?

# OPTION 1: Throw everything into one big box.
# OPTION 2: Arrange books according to their subjects.
# OPTION 3: Arrange books alphabetically.

# These are different ways of organising information.

# DATA STRUCTURE:
# A way to STORE and ORGANISE data.

# Examples:
# List  = Stores multiple items in order.
# Dict  = Stores information using KEY and VALUE.
# Set   = Stores unique items (no duplicates).
# Stack = Last item entered comes out first.
# Queue = First item entered comes out first.

# ALGORITHM:
# A step-by-step method to solve a problem.

# Example:
# Problem: Find the biggest number.

# Steps:
# 1. Take the first number.
# 2. Assume it is the biggest.
# 3. Check the next number.
# 4. If the next number is bigger, update your answer.
# 5. Repeat until all numbers are checked.

# THAT IS AN ALGORITHM!

# DSA = Organising data + Solving problems efficiently.

# 2. WHY DO WE NEED DSA?

# Imagine two programs that find a number in a list.

# PROGRAM A:
# Checks numbers one by one.

# PROGRAM B:
# Uses a smart method to eliminate half the possibilities.

# Both might find the answer.
# But one might take much less time!

# DSA helps us write programs that:
# 1. Solve problems correctly.
# 2. Run faster.
# 3. Use less memory.
# 4. Handle larger amounts of data.

# IMPORTANT:
# A program working with 10 numbers is easy.
# A program working with 10 MILLION numbers is a different challenge.

# 3. TIME COMPLEXITY (HOW FAST IS OUR ALGORITHM?)

# Time complexity tells us:
# HOW DOES THE WORK GROW WHEN INPUT SIZE GROWS?

# We use BIG-O notation to describe this growth.

# Let n = Number of items.

# O(1) = CONSTANT TIME
# Example:
# Getting the first item from a list.

# arr = [10, 20, 30, 40]
# print(arr[0])

# We access the first item directly.
# It doesn't matter whether the list has 4 or 4 million items.

# O(log n) = LOGARITHMIC TIME
# Example:
# Binary Search.

# Imagine finding a word in a dictionary.
# Instead of checking every page:
# 1. Open the middle.
# 2. Decide which half contains the word.
# 3. Throw away the other half.
# 4. Repeat.

# Every step reduces the remaining search area.

# O(n) = LINEAR TIME
# Example:
# One loop checking every item.

# n = 5
# We perform approximately 5 checks.

# O(n^2) = QUADRATIC TIME
# Example:
# One loop INSIDE another loop.

# If n = 5:
# Outer loop runs 5 times.
# Inner loop runs 5 times for every outer turn.
# Total = 5 * 5 = 25 operations.

# IMPORTANT:
# Two SEPARATE loops are NOT automatically O(n^2).

# Example:
# First loop = 5 operations.
# Second loop = 5 operations.
# Total = 10 operations.

# O(n + n) = O(2n) = O(n).

# We ignore constant multipliers in Big-O.

# SIMPLE SPEED ORDER:

# O(1)       -> Usually very fast.
# O(log n)   -> Very efficient.
# O(n)       -> Checks items one by one.
# O(n log n) -> Common in efficient sorting.
# O(n^2)     -> Can become slow for large inputs.
# O(2^n)     -> Grows extremely quickly.

# REMEMBER:
# Big-O describes growth, not exact seconds.

# 4. WHAT IS A WHILE LOOP?

# Imagine a child climbing stairs.

# Step 1: Start at stair 1.
# Step 2: Check whether the next stair exists.
# Step 3: Climb one stair.
# Step 4: Repeat until there are no more stairs.

# A while loop does the same thing.

# EVERY WHILE LOOP HAS 3 IMPORTANT PARTS:

# 1. START    -> Where do we begin?
# 2. CONDITION -> Should we continue?
# 3. UPDATE   -> How do we move forward?

# Example: Print numbers 1 to 5.

i = 1                  # START

while i <= 5:          # CONDITION
    print(i)
    i += 1             # UPDATE

# OUTPUT:
# 1
# 2
# 3
# 4
# 5

# UNDERSTAND THE WORKING:

# First turn:
# i = 1
# Is 1 <= 5? YES
# Print 1.
# Increase i to 2.

# Second turn:
# i = 2
# Is 2 <= 5? YES
# Print 2.
# Increase i to 3.

# Third turn:
# i = 3
# Is 3 <= 5? YES
# Print 3.
# Increase i to 4.

# Fourth turn:
# i = 4
# Is 4 <= 5? YES
# Print 4.
# Increase i to 5.

# Fifth turn:
# i = 5
# Is 5 <= 5? YES
# Print 5.
# Increase i to 6.

# Sixth turn:
# i = 6
# Is 6 <= 5? NO
# STOP!

# IMPORTANT:
# The condition is checked BEFORE every execution.

# WHAT IF WE FORGET i += 1?

# i will always remain 1.
# Condition 1 <= 5 will always be TRUE.
# The loop will never stop.

# This is called an INFINITE LOOP.

# 5. PROBLEM 1: SUM NUMBERS FROM 1 TO N

# PROBLEM:
# Add all numbers from 1 to 5.

# 1 + 2 + 3 + 4 + 5 = 15

# FIRST UNDERSTAND THE LOGIC:

# We need two things:
# 1. num   -> Which number are we adding?
# 2. total -> How much have we added so far?

# WHY total = 0?
# Because we haven't added anything yet.

# WHY num = 1?
# Because we want to start counting from 1.

# WHY total = total + num?
# Because we add the current number to our previous total.


def sum_using_while(n):

    total = 0
    num = 1

    while num <= n:

        total = total + num

        num += 1

    return total


print(sum_using_while(5))  # 15


# DRY RUN (FOLLOW EVERY STEP):

# n = 5
#
# num    total    WORK
# --------------------------
# 1      1        0 + 1
# 2      3        1 + 2
# 3      6        3 + 3
# 4      10       6 + 4
# 5      15       10 + 5
#
# num becomes 6.
# 6 <= 5 is FALSE.
# Loop stops.
# Answer = 15.

# COMPLEXITY:
# Time  = O(n), because we visit every number.
# Space = O(1), because we use only a fixed number of variables.

# 6. CAN WE SOLVE THE SAME PROBLEM FASTER?

# YES! MATHEMATICS.

# Formula:
#
# SUM = n * (n + 1) / 2

# Example:
# n = 5
#
# 5 * 6 / 2 = 15

# Python uses // for integer division.


def sum_fast(n):

    return (n * (n + 1)) // 2


print(sum_fast(5))  # 15

# COMPARISON:

# WHILE LOOP:
# Checks 1, 2, 3, 4, 5 separately.
# Time = O(n).

# FORMULA:
# Calculates the answer directly.
# Time = O(1) in the usual introductory DSA model.

# LESSON:
# Sometimes a mathematical formula can replace a loop.

# NOTE:
# Python handles very large integers using additional memory,
# so O(1) is the standard simplified DSA analysis here.

# 7. IMPORTANT MATHEMATICAL OPERATORS FOR DSA

# These two operators are EXTREMELY IMPORTANT.

# Imagine:
# n = 4829

# OPERATOR 1: MODULO (%)

# 4829 % 10 = 9

# It gives us the REMAINDER.
# When we divide a number by 10, the remainder is its last digit.

# OPERATOR 2: FLOOR DIVISION (//)

# 4829 // 10 = 482

# It removes the last digit.

# REMEMBER:

# % 10  = TAKE the last digit.
# // 10 = REMOVE the last digit.

# EXAMPLE:

# Number = 4829
#
# 4829 % 10  = 9
# 4829 // 10 = 482
#
# 482 % 10   = 2
# 482 // 10  = 48
#
# 48 % 10    = 8
# 48 // 10   = 4
#
# 4 % 10     = 4
# 4 // 10    = 0

# THIS IS THE FOUNDATION OF DIGIT-BASED PROBLEMS!

# 8. PROBLEM 2: COUNT THE NUMBER OF DIGITS

# PROBLEM:
# Find how many digits are present in a number.

# Example:
# n = 4829
# Answer = 4

# HOW DO WE THINK?

# We don't know how many digits the number contains.
# So instead of using a fixed number of repetitions,
# we use a while loop.

# LOGIC:
# 1. Take the number.
# 2. Remove its last digit.
# 3. Increase our counter.
# 4. Repeat until the number becomes 0.

# WHY count = 0?
# Because we haven't counted any digits yet.

# WHY n // 10?
# Because every division removes one digit.

# WHY count += 1?
# Because we successfully removed one digit.


def count_digits(n):

    if n == 0:
        return 1

    count = 0

    while n > 0:

        n = n // 10

        count += 1

    return count


print(count_digits(4829))  # 4


# DRY RUN:

# Original number = 4829
#
# TURN 1:
# n = 4829
# Remove last digit -> 482
# count = 1
#
# TURN 2:
# n = 482
# Remove last digit -> 48
# count = 2
#
# TURN 3:
# n = 48
# Remove last digit -> 4
# count = 3
#
# TURN 4:
# n = 4
# Remove last digit -> 0
# count = 4
#
# n > 0 is now FALSE.
# STOP!
#
# Answer = 4.

# COMPLEXITY:
# Time  = O(log n), because we remove one decimal digit per turn.
# Space = O(1), because we use a fixed number of variables.

# WHY NOT O(n)?
# Because we are NOT checking every number from 1 to n.
# We are reducing the number by dividing it by 10.

# 9. PROBLEM 3: REVERSE A NUMBER

# PROBLEM:
# Reverse the digits of a number.

# Example:
# Input  = 4829
# Output = 9284

# THINK LIKE A PROBLEM SOLVER:

# We already know:
# % 10  -> Takes the last digit.
# // 10 -> Removes the last digit.

# But where will we store the reversed number?

# We create another variable called rev.

# Initially:
# rev = 0

# HOW DO WE BUILD THE REVERSED NUMBER?

# Formula:

# rev = rev * 10 + digit

# WHY MULTIPLY BY 10?

# Imagine:
# rev = 9

# We want to add 2 after 9.

# 9 * 10 = 90
# 90 + 2 = 92

# We moved 9 one place to the left and added 2.

# That is why we multiply by 10!


def reverse_number(n):

    rev = 0

    while n > 0:

        digit = n % 10

        rev = rev * 10 + digit

        n = n // 10

    return rev


print(reverse_number(4829))  # 9284

# DRY RUN:

# Original n = 4829
# rev = 0

# TURN 1:
# digit = 4829 % 10 = 9
# rev = 0 * 10 + 9 = 9
# n = 4829 // 10 = 482

# TURN 2:
# digit = 482 % 10 = 2
# rev = 9 * 10 + 2 = 92
# n = 482 // 10 = 48

# TURN 3:
# digit = 48 % 10 = 8
# rev = 92 * 10 + 8 = 928
# n = 48 // 10 = 4

# TURN 4:
# digit = 4 % 10 = 4
# rev = 928 * 10 + 4 = 9284
# n = 4 // 10 = 0

# n > 0 is FALSE.
# STOP!

# Answer = 9284.

# COMPLEXITY:
# Time  = O(log n).
# Space = O(1).


# 10. WHAT IS A GUARD CLAUSE?

# A GUARD CLAUSE is an IF condition that handles a special
# situation before the main logic starts.

# Imagine a security guard at a building.

# Before allowing someone inside:
# The guard checks whether the person is allowed.

# Similarly, our program checks special inputs first.

# QUESTION:
# Do we ALWAYS need an IF condition at the beginning?

# ANSWER:
# NO!

# We only need it when the normal logic cannot handle
# a particular input correctly.

# EXAMPLE 1: COUNT DIGITS

# What happens if n = 0?

# while n > 0:

# 0 > 0 is FALSE.

# Loop never runs.
# count remains 0.

# But 0 has ONE digit!

# Therefore:

# if n == 0:
#     return 1

# We NEED this guard clause.

# EXAMPLE 2: REVERSE NUMBER

# What happens if n = 0?

# rev = 0

# while n > 0:
#     ...

# Condition is FALSE.
# Loop never runs.
# return rev gives 0.

# The answer is already correct!

# Therefore, we DON'T need an IF condition.

# GOLDEN RULE:

# 1. Write the normal logic.
# 2. Test special inputs.
# 3. Add a guard clause only when necessary.

# 11. TIME COMPLEXITY VS SPACE COMPLEXITY

# TIME COMPLEXITY:
# How does the amount of work grow?

# SPACE COMPLEXITY:
# How does the extra memory usage grow?

# EXAMPLE:

def example(n):

    total = 0
    count = 0

    while count < n:

        total += count
        count += 1

    return total

# Even if n = 1,000,000:
# We still use only two variables.

# TIME COMPLEXITY = O(n)
# SPACE COMPLEXITY = O(1)

# WHY?
# The loop runs n times.
# But we don't create n additional variables or a new list.

# IMPORTANT:
# Input storage is usually excluded when discussing
# auxiliary space complexity.

# 12. COMMON BEGINNER MISTAKES

# MISTAKE 1:
# Forgetting to update the counter.
#
# Result: Infinite loop.

# MISTAKE 2:
# Using < instead of <=.
#
# Example:
# while i < 5
# Stops before processing 5.

# MISTAKE 3:
# Updating a variable at the wrong place.
#
# Understand whether you need the old value or new value.

# MISTAKE 4:
# Forgetting special inputs.
#
# Always test 0, 1 and other boundary values.

# MISTAKE 5:
# Memorising code without understanding it.
#
# You should be able to explain WHY every line exists.

# 13. YOUR DSA PROBLEM-SOLVING FRAMEWORK

# Whenever you receive a new DSA problem, follow these steps.

# STEP 1: UNDERSTAND THE PROBLEM
# What is the question asking?

# STEP 2: IDENTIFY THE INPUT
# What information are we receiving?

# STEP 3: IDENTIFY THE OUTPUT
# What answer should we return?

# STEP 4: THINK OF THE LOGIC
# Explain the solution in simple English.

# STEP 5: IDENTIFY VARIABLES
# What information must we remember?

# STEP 6: WRITE THE CODE
# Convert your logic into Python.

# STEP 7: DRY RUN
# Execute the code manually, one step at a time.

# STEP 8: TEST EDGE CASES
# Try 0, 1, empty inputs and unusual values where relevant.

# STEP 9: ANALYSE COMPLEXITY
# Time complexity?
# Space complexity?

# THIS IS HOW YOU DEVELOP PROBLEM-SOLVING SKILLS!