// Q1: The Private Counter
// How would you create a counter that cannot be modified directly from the console?

function counter() {
    let count = 0;
    return {
        increment: () => ++count,
        getValue: () => count
    };
}
const myCounter = counter();
myCounter.increment(); 
console.log(myCounter.getValue()); // 1
// 'count' is inaccessible directly!

//-------------------------------------------------------------------------------------------------------------

// What is the output here?

function outer() {
    let x = 10;
    return function inner() {
        x++;
        console.log(x);
    };
}
const fn = outer();
fn();
fn();