let prompt = require("prompt-sync")();
let a = prompt("enter the number of start which you proint it : ")

for (let i = 0; i <= a; i++) { 
  // console.log("*")
  for (let j = 0; j <= i; j++) { 

    process.stdout.write("*");
  }
  process.stdout.write("\n");

}