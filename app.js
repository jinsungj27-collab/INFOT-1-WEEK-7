console.log("Week 7 JavaScript loaded successfully.");

function calculateAverage(scores) {
  let total = 0;
  for (let i = 0; i < scores.length; i++) {
    total = total + scores[i];
  }
  return total / scores.length;
}

function getRemark(average) {
  if (average >= 90) {
    return "Excellent";
  } else if (average >= 85) {
    return "Very Good";
  } else if (average >= 80) {
    return "Good";
  } else if (average >= 75) {
    return "Passed";
  } else {
    return "Needs Improvement";
  }
}

function findHighest(scores) {
  let highest = scores[0];
  for (let i = 1; i < scores.length; i++) {
    if (scores[i] > highest) {
      highest = scores[i];
    }
  }
  return highest;
}

function findLowest(scores) {
  let lowest = scores[0];
  for (let i = 1; i < scores.length; i++) {
    if (scores[i] < lowest) {
      lowest = scores[i];
    }
  }
  return lowest;
}

const studentName = prompt("Enter student name:");

const scores = [];
for (let i = 1; i <= 5; i++) {
  let isValid = false;
  while (!isValid) {
    const rawInput = prompt("Enter score " + i + " of 5 (0 to 100):");
    const score = Number(rawInput);

    if (
      rawInput === null ||
      rawInput.trim() === "" ||
      isNaN(score) ||
      score < 0 ||
      score > 100
    ) {
      alert("Invalid score. Enter a number from 0 to 100.");
    } else {
      scores.push(score);
      isValid = true;
    }
  }
}

const average = calculateAverage(scores);
const remark = getRemark(average);
const highest = findHighest(scores);
const lowest = findLowest(scores);

const result = {
  studentName,
  scores,
  average,
  remark,
  highest,
  lowest
};

console.table(result);

const summaryMessage =
  "Student Name: " + result.studentName + "\n" +
  "Scores: " + result.scores.join(", ") + "\n" +
  "Average: " + result.average.toFixed(2) + "\n" +
  "Highest: " + result.highest + "\n" +
  "Lowest: " + result.lowest + "\n" +
  "Remark: " + result.remark;

console.log(summaryMessage);
alert(summaryMessage);
