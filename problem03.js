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

// test
console.log(
  bestTeam(
    { name: "Brazil", foul: 5, cardY: 1, cardR: 0 },
    { name: "Argentina", foul: 7, cardY: 0, cardR: 0 }
  )
);
console.log(
  bestTeam(
    { name: "Germany", foul: 12, cardY: 0, cardR: 0 },
    { name: "Sweden", foul: 7, cardY: 4, cardR: 1 }
  )
);
console.log(
  bestTeam(
    { name: "Germany", foul: 10, cardY: 1, cardR: 1 },
    { name: "France", foul: 10, cardY: 2, cardR: 1 }
  )
);
console.log(
  bestTeam({ name: "Germany", foul: 10, cardY: 1, cardR: 1 }, "France")
);
// console.log(bestTeam({ name: "Germany", foul: 10, cardY: 1, cardR: 1 }, 20));
// console.log(bestTeam({ name: "Germany", foul: 10, cardY: 1, cardR: 1 }, []));
// console.log(bestTeam({ name: "Germany", foul: 10, cardY: 1, cardR: 1 }, {}));
// console.log(bestTeam(null, null));
// console.log(bestTeam());
// console.log(bestTeam({},{}));
// console.log(bestTeam([],[]));
