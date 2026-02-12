# pattern-dsa
This is a simple pattern program written in JavaScript (Node.js). It prints a triangle star (*) pattern in the terminal.
⭐ Star Pattern Program (Node.js)

This is a simple pattern program written in JavaScript (Node.js).
It prints a triangle star (*) pattern in the terminal.

We use:

prompt-sync → to take input from the user

for loops → to print the pattern

📌 What This Program Does

It asks the user to enter a number.

That number decides how many rows of stars will be printed.

The program prints stars in a triangle pattern like this:

Example (if user enters 6):

*
**
***
****
*****
******

🧠 Logic Explanation
Step 1️⃣ – Take Input

We use prompt-sync to get input from the terminal.

let prompt = require("prompt-sync")();
let a = prompt("Enter the number: ");

Step 2️⃣ – First for Loop (Outer Loop)
for (let i = 1; i <= a; i++)


This loop decides how many rows will print.

If user enters 6, this loop runs 6 times.

So the pattern will have 6 rows.

Step 3️⃣ – Second for Loop (Inner Loop)
for (let j = 1; j <= i; j++)


This loop prints the stars.

It runs based on the value of i.

When i = 1 → prints 1 star

When i = 2 → prints 2 stars

When i = 3 → prints 3 stars

And so on...

That’s why we need two loops:

Loop	Purpose
Outer loop	Controls number of rows
Inner loop	Controls number of stars in each row
Step 4️⃣ – Line Break
process.stdout.write("\n");


We use this outside the inner loop because:

After printing stars in one row,

We move to the next line,

So the pattern becomes vertical.

💻 Full Code
let prompt = require("prompt-sync")();

let a = prompt("Enter the number of rows: ");

for (let i = 1; i <= a; i++) {

    for (let j = 1; j <= i; j++) {
        process.stdout.write("*");
    }

    process.stdout.write("\n");
}

▶️ How To Run
1️⃣ Install prompt-sync
npm install prompt-sync
