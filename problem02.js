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

    // for (let char of str) {
    //   if (char !== " ") {
    //     result += char.toUpperCase();
    //   }
    // }

    return result;
  }
}

// test

console.log(onlyCharacter(" h e llo wor ld"));
console.log(onlyCharacter("Cy bar- At tac k "));
console.log(onlyCharacter(" ha ck m e 1 @ru.c n "));
console.log(onlyCharacter("Serv er : : Do wn"));
console.log(onlyCharacter(["hack", "me"]));
console.log(onlyCharacter(true));
