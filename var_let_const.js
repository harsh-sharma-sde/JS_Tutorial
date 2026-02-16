if (true) {
    var functional = "I leak out!";
    let block = "I stay inside!";
}
console.log(functional); // "I leak out!"
console.log(block);      // ReferenceError: block is not defined

//---------------------------------------------------------------------------------

console.log(a); // undefined (classic var behavior)
var a = 10;

console.log(b); // ReferenceError: Cannot access 'b' before initialization
let b = 20;     // <--- This is where the TDZ ends for 'b'

//----------------------------------------------------------------------------------

const user = { name: "Alice" };
user.name = "Bob"; // This works fine! 
// user = { name: "Charlie" }; // Error: Assignment to constant variable.

//----------------------------------------------------------------------------------

// Q1: The Loop Mystery
// What is the output of this code?

for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 100);
}

// Answer: 3, 3, 3.
// Because var is function-scoped, there is only one i shared by all timeouts. By the time the 100ms passes, the loop has finished and i is 3.
// Fix: Use let i, which creates a new binding for every iteration.

//-----------------------------------------------------------------------------------

// Q2: Redeclaration
// Will this code throw an error?

var x = 1;
var x = 2;

let y = 1;
let y = 2;

// Answer: It will crash on let y = 2.
// var allows you to redeclare variables in the same scope (often leading to bugs). let and const are stricter and will throw a SyntaxError.

