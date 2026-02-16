// 1. Implicit vs. Explicit Coercion
// Explicit Coercion: When you intentionally convert a value using built-in functions like Number(), String(), or Boolean(). It's clear and readable.

// Implicit Coercion: When JavaScript converts types behind the scenes. This usually happens with operators like +, -, ==, or inside if statements.

// Explicit
let price = Number("100"); // 100 (Number)

// Implicit
let result = "5" - 2;   // 3 (Number) -> JS assumes minus means math
let result2 = "5" + 2;  // "52" (String) -> JS assumes plus means concatenation

//------------------------------------------------------------------------------------------------

// 2. Equality Checks: == vs ===
// Loose Equality (==): Performs Type Coercion. It tries to make the types match before comparing the values.
// +1

// Strict Equality (===): Compares both Value and Type. No conversion happens. If the types are different, it immediately returns false.

5 == "5";  // true (The string "5" is coerced to the number 5)
5 === "5"; // false (Different types)

//----------------------------------------------------------------------------------------------------

// 3. Edge Cases: null vs undefined
// These two often behave similarly but have distinct rules during coercion.

// In ==: null and undefined are only equal to each other and nothing else.

// In math: null is coerced to 0, while undefined is coerced to NaN.

console.log(null == undefined); // true
console.log(null === undefined); // false

console.log(5 + null);      // 5 (5 + 0)
console.log(5 + undefined); // NaN (5 + Not-a-Number)

//-------------------------------------------------------------------------------------------------

// Q1: The Empty Array Paradox
// What is the result of [] == ![]?
// Answer: true.

// ![] is evaluated first. Since an array is truthy, ![] becomes false.

// Now we have [] == false.

// JS coerces the empty array to an empty string "", and false to 0.

// Now we have "" == 0.

// The empty string is coerced to 0.

// Result: 0 == 0, which is true.

//----------------------------------------------------------------------------------------------------

// Q2: Addition vs. Subtraction
// What is the output of 1 + 2 + "3" and "1" + 2 + 3?
// Answer: "33" and "123".

// JavaScript reads left to right.

// 1 + 2 is 3, then 3 + "3" becomes "33".

// "1" + 2 becomes "12", then "12" + 3 becomes "123".

// Q3: The NaN trap
// How do you check if a value is NaN? Why is val === NaN a bad idea?
// Answer: You must use Number.isNaN(val).
// NaN is the only value in JavaScript that is not equal to itself. Therefore, NaN === NaN is false.

// The "Falsy" Cheat Sheet
// In JavaScript, only these values coerce to false in a boolean context:

// false

// 0 (and -0, 0n)

// "" (empty string)

// null

// undefined

// NaN

// Everything else is Truthy, including empty arrays [] and empty objects {}.