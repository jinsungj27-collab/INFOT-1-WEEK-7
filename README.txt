Name: [Jin Sung E. Jung]
Section: [BSIT - 2B]
Activity title: Week 7 JavaScript Grade Utility
Utility purpose: This standalone JavaScript utility collects a student's name and five validated numeric scores (from 0 to 100) using browser dialogs. It calculates the average, highest score, lowest score, and corresponding grade remark, then outputs the results to the browser console and an alert box.
Function roles:
- calculateAverage(scores): Loops through the scores array to sum all values and returns total / scores.length.
- getRemark(average): Evaluates the numeric average with if/else conditions and returns "Excellent", "Very Good", "Good", "Passed", or "Needs Improvement".
- findHighest(scores): Loops through the scores array starting from scores[0] to compare values and return the highest score.
- findLowest(scores): Loops through the scores array starting from scores[0] to compare values and return the lowest score.
Invalid-score handling: For each of the five scores, an inner while loop converts the prompt input with Number() and checks if the raw input is null (cancelled) or empty, if the converted value is NaN (such as "abc"), or if the number is less than 0 or greater than 100; if invalid, it displays alert("Invalid score. Enter a number from 0 to 100.") and repeats until a valid score is entered.
Test results:
1. 90, 90, 90, 90, 90 -> [TO FILL AFTER MY TESTING]
2. 85, 85, 85, 85, 85 -> [TO FILL AFTER MY TESTING]
3. 80, 80, 80, 80, 80 -> [TO FILL AFTER MY TESTING]
4. 75, 75, 75, 75, 75 -> [TO FILL AFTER MY TESTING]
5. 74, 74, 74, 74, 74 -> [TO FILL AFTER MY TESTING]
6. 100, 95, 90, 85, 80 -> [TO FILL AFTER MY TESTING]
Bug and fix: [TO FILL AFTER MY DEBUGGING]
Confirmation: No DOM manipulation or event-listener code was used.
Unresolved issues: none
