// 1. The Big Three: Map, Filter, Reduce
// These methods are non-mutating—they return new data rather than changing the original array.

// map(): Transforms every element in an array and returns a new array of the same length.

// filter(): Returns a new array containing only the elements that pass a specific test.

// reduce(): "Reduces" an array to a single value (like a sum, an object, or a string) by accumulating results.

// The Polyfill Implementations (Interview Requirement)
// Writing these from scratch proves you understand the underlying logic.

// Map Polyfill
Array.prototype.myMap = function(callback) {
    const result = [];
    for (let i = 0; i < this.length; i++) {
        result.push(callback(this[i], i, this));
    }
    return result;
};

// Filter Polyfill
Array.prototype.myFilter = function(callback) {
    const result = [];
    for (let i = 0; i < this.length; i++) {
        if (callback(this[i], i, this)) {
            result.push(this[i]);
        }
    }
    return result;
};

// Reduce Polyfill (The hardest one)
Array.prototype.myReduce = function(callback, initialValue) {
    let accumulator = initialValue !== undefined ? initialValue : this[0];
    let startIndex = initialValue !== undefined ? 0 : 1;

    for (let i = startIndex; i < this.length; i++) {
        accumulator = callback(accumulator, this[i], i, this);
    }
    return accumulator;
};

//-------------------------------------------------------------------------------

// 2. Iteration & Validation: forEach, every, some
// forEach(): Just executes a function for each element. It returns undefined.

// every(): Returns true if all elements pass the test.

// some(): Returns true if at least one element passes the test.

// Pro Tip: every() and some() feature short-circuiting. As soon as the result is certain (e.g., some finds one match), it stops iterating. forEach does not.

//-----------------------------------------------------------------------------------

// Q1: The map vs forEach distinction
// When should you use map over forEach?
// Answer: Use map when you want to transform data and create a new array. Use forEach when you want to perform "side effects" (like saving to a database or logging) and don't care about the return value.
// Red Flag: Using map but not saving the result is a waste of memory.

//-----------------------------------------------------------------------------------

// Q2: The parseInt Trap
// What is the output of ["1", "7", "11"].map(parseInt)?
// Answer: [1, NaN, 3].
// map passes three arguments to the callback: (value, index, array).
// parseInt takes two: (string, radix).
// So, it executes:

// parseInt("1", 0) → 1 (radix 0 defaults to 10).

// parseInt("7", 1) → NaN (radix 1 is invalid).

// parseInt("11", 2) → 3 (binary "11" is 3).

//-------------------------------------------------------------------------------------

// Q3: reduce without an Initial Value
// What happens if you call [].reduce((acc, val) => acc + val)?
// Answer: It throws a TypeError. If the array is empty and no initialValue is provided, reduce has nothing to start with. Always provide an initial value (like 0 or {}) for safety.

//-------------------------------------------------------------------------------------

// Q4: Modifying the Original Array
// If you change an object property inside a map callback, does the original array change?
// Answer: Yes. While map returns a new array, the elements inside are still references to the same objects in memory.
// Fix: Use the spread operator to create a shallow copy: return { ...item, newProp: 'value' };

//---------------------------------------------------------------------------------------

// Method Selection Guide

// If you want to...,Use...
// Create a new array with changes,map
// Remove unwanted items,filter
// Calculate a single sum/total,reduce
// Check if anything matches,some
// Confirm everyone matches,every
// Just loop through (logging/DOM),forEach