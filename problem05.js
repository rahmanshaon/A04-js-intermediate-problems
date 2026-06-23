function resultReport(marks) {
  // You have to write your code here
  if (!Array.isArray(marks)) {
    return "Invalid";
  } else {
    if (marks.length === 0) {
      let result = { finalScore: 0, pass: 0, fail: 0 };
      return result;
    } else {
      let totalMarks = 0;
      let passCount = 0;
      let failCount = 0;

      for (let i = 0; i < marks.length; i++) {
        totalMarks += marks[i];
        if (marks[i] >= 40) {
          passCount++;
        } else {
          failCount++;
        }
      }

      // for (let mark of marks) {
      //   totalMarks += mark;
      //   if (mark >= 40) {
      //     passCount++;
      //   } else {
      //     failCount++;
      //   }
      // }

      let average = totalMarks / marks.length;
      let finalScore = Math.round(average);
      let result = {
        finalScore: finalScore,
        pass: passCount,
        fail: failCount,
      };

      return result;
    }
  }
}

// test
console.log(resultReport([]));
console.log(resultReport([98, 87, 67, 91, 92, 33, 87]));
console.log(resultReport([99, 87, 67, 12, 87]));
console.log(resultReport([99]));
console.log(resultReport(100));
