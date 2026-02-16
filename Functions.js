// Functions in JavaScript are "First-Class Citizens," meaning they can be treated like any other variable. This flexibility gives rise to some of the most powerful patterns in the language.

// 1. Higher-Order Functions (HOF)
// An HOF is a function that either takes another function as an argument or returns a function.

// Examples: map, filter, and reduce are the most common built-in HOFs.

// Why? They allow for abstraction and cleaner, more reusable code.

const multiplyBy = (factor) => (num) => num * factor;
const double = multiplyBy(2);
console.log(double(5)); // 10

//--------------------------------------------------------------------------------

// 2. Currying (Normal & Infinite)
// Currying transforms a function that takes multiple arguments into a sequence of functions that each take a single argument.

// Normal Currying

const sum = (a) => (b) => (c) => a + b + c;
console.log(sum(1)(2)(3)); // 6

// Infinite Currying (Interview Favorite)
// The goal is to write a function that can take any number of arguments like add(1)(2)(3)...(n).

function add(a) {
    return function(b) {
        if (b !== undefined) return add(a + b);
        return a;
    };
}
console.log(add(1)(2)(3)(4)()); // 10

//------------------------------------------------------------------------------------

// 3. IIFE (Immediately Invoked Function Expression)
// An IIFE is a function that runs as soon as it is defined. It’s used to create a private scope and avoid polluting the global namespace.

(function() {
    let privateVar = "I'm hidden";
    console.log("Running immediately!");
})();
// console.log(privateVar); // ReferenceError

//--------------------------------------------------------------------------------------

// 4. Generator Functions & Iterators
// Generators are special functions that can be paused and resumed. They use the function* syntax and the yield keyword.

// They return an Iterator object.

// They are great for handling large datasets (lazy evaluation) or creating unique IDs.

function* numberGenerator() {
    yield 1;
    yield 2;
    return 3;
}

const gen = numberGenerator();
console.log(gen.next()); // { value: 1, done: false }
console.log(gen.next()); // { value: 2, done: false }
console.log(gen.next()); // { value: 3, done: true }

//-----------------------------------------------------------------------------------------

// Q1: The Currying Termination
// In the infinite currying example add(1)(2)(3)(), why do we need the empty parentheses at the end?
// Answer: Because each call returns a function to allow further chaining. We need a signal (the empty call) to tell the function to stop returning more functions and finally return the accumulated value.

//---------------------------------------------------------------------------------------

// Q2: IIFE and the Module Pattern
// How can you use an IIFE to create a singleton "Counter" object?

const Counter = (function() {
    let count = 0;
    return {
        inc: () => ++count,
        get: () => count
    };
})();
Counter.inc();
console.log(Counter.get()); // 1

//-------------------------------------------------------------------------------------------

// Q3: Generators vs. Normal Functions
// Can you call a Generator function twice to get the same results?
// Answer: If you call the generator function again, it returns a new iterator starting from the beginning. However, if you have an iterator instance and it reaches done: true, you cannot "restart" it. You must create a new one.

//--------------------------------------------------------------------------------------------

// Q4: HOF Memory Management
// Do Higher-Order Functions contribute to memory leaks?
// Answer: They can. Since HOFs often involve closures, they keep variables from the outer scope in memory. If those inner functions are stored globally or in long-running arrays, the outer variables cannot be garbage collected.

//-----------------------------------------------------------------------------------------

// Function Summary Table

// Feature,Syntax,Best Use Case
// HOF,fn(fn) or return fn,"Composition, Callbacks"
// Currying,f(a)(b)(c),Pre-configuring functions (Event handlers)
// IIFE,(() => {})(),"Privacy, Avoid Global Pollution"
// Generators,function*,"Lazy loading, Asynchronous streams"