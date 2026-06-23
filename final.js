function totalFine(fare) {
  // You have to write your code here
  if (typeof fare !== "number" || fare <= 0) {
    return "Invalid";
  } else {
    let totalFine = fare + fare * 0.2 + 30;
    return totalFine;
  }
}

function onlyCharacter(str) {
  // You have to write your code here
  if (typeof str !== "string") {
    return "Invalid";
  } else {
    let result = "";

    for (let i = 0; i < str.length; i++) {
      if (str[i] !== " ") {
        result += str[i].toUpperCase();
      }
    }

    return result;
  }
}

function bestTeam(player1, player2) {
  // You have to write your code here
  if (
    !player1 ||
    !player2 ||
    typeof player1 !== "object" ||
    typeof player2 !== "object" ||
    Array.isArray(player1) ||
    Array.isArray(player2)
  ) {
    return "Invalid";
  } else {
    let teamTotal1 = player1.foul + player1.cardY + player1.cardR;
    let teamTotal2 = player2.foul + player2.cardY + player2.cardR;

    if (teamTotal1 < teamTotal2) {
      return player1.name;
    } else if (teamTotal2 < teamTotal1) {
      return player2.name;
    } else {
      return "Tie";
    }
  }
}

function isSame(arr1, arr2) {
  // You have to write your code here
  if (!Array.isArray(arr1) || !Array.isArray(arr2)) {
    return "Invalid";
  } else {
    if (arr1.length !== arr2.length) {
      return false;
    } else {
      for (let i = 0; i < arr1.length; i++) {
        if (arr1[i] !== arr2[i]) {
          return false;
        }
      }
      return true;
    }
  }
}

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
