// Manual deepClone implementation (Interview Favorite)

function deepClone(obj) {
    if (obj === null || typeof obj !== "object") return obj;
    
    const clone = Array.isArray(obj) ? [] : {};
    for (let key in obj) {
        clone[key] = deepClone(obj[key]); // Recursive call
    }
    return clone;
}

// 1️⃣ Deep Clone Using Stack (Iterative – No Recursion)

// This avoids call stack overflow for very deep objects.

function deepClone(obj) {
    if (obj === null || typeof obj !== "object") return obj;

    const root = Array.isArray(obj) ? [] : {};
    const stack = [{ source: obj, target: root }];

    while (stack.length) {
        const { source, target } = stack.pop();

        for (let key in source) {
            if (source[key] !== null && typeof source[key] === "object") {
                target[key] = Array.isArray(source[key]) ? [] : {};
                stack.push({
                    source: source[key],
                    target: target[key]
                });
            } else {
                target[key] = source[key];
            }
        }
    }

    return root;
}

// 🔹 How it works:

// We maintain our own stack instead of recursion.

// Each stack item contains:

// source → original object

// target → cloned object reference

//--------------------------------------------------------------------

// 2️⃣ Deep Clone Using reduce + Spread Operator

// Here we use Object.keys() + reduce() + spread.

function deepClone(obj) {
    if (obj === null || typeof obj !== "object") return obj;

    return Object.keys(obj).reduce((acc, key) => {
        const value = obj[key];

        acc[key] =
            value !== null && typeof value === "object"
                ? deepClone(value)
                : value;

        return acc;
    }, Array.isArray(obj) ? [] : {});
}

//------------------------------------------------------------------------

// 3️⃣ Deep Clone Using Spread Operator (Functional Style)

function deepClone(obj) {
    if (obj === null || typeof obj !== "object") return obj;

    if (Array.isArray(obj)) {
        return obj.map(item => deepClone(item));
    }

    return {
        ...Object.keys(obj).reduce((acc, key) => ({
            ...acc,
            [key]: deepClone(obj[key])
        }), {})
    };
}

// All these implementations:

// ❌ Do NOT handle:

// Circular references

// Date

// Map / Set

// Functions

// Symbol keys

// For production, use:

// structuredClone(obj)

// Why avoid recursion?
// Recursive solution may cause call stack overflow

// Iterative stack solution gives better control

// More scalable for deeply nested objects

//-----------------------------------------------------------------

// ✅ Advanced Deep Clone Implementation

function deepClone(value, hash = new WeakMap()) {
    // 1️⃣ Handle primitives & functions
    if (value === null || typeof value !== "object") {
        return value;
    }

    if (typeof value === "function") {
        return value; // Copy function reference
    }

    // 2️⃣ Handle circular reference
    if (hash.has(value)) {
        return hash.get(value);
    }

    // 3️⃣ Handle Date
    if (value instanceof Date) {
        return new Date(value);
    }

    // 4️⃣ Handle Map
    if (value instanceof Map) {
        const result = new Map();
        hash.set(value, result);

        value.forEach((val, key) => {
            result.set(deepClone(key, hash), deepClone(val, hash));
        });

        return result;
    }

    // 5️⃣ Handle Set
    if (value instanceof Set) {
        const result = new Set();
        hash.set(value, result);

        value.forEach(val => {
            result.add(deepClone(val, hash));
        });

        return result;
    }

    // 6️⃣ Handle Array
    if (Array.isArray(value)) {
        const result = [];
        hash.set(value, result);

        value.forEach((item, index) => {
            result[index] = deepClone(item, hash);
        });

        return result;
    }

    // 7️⃣ Handle Object + Symbol keys
    const result = {};
    hash.set(value, result);

    Reflect.ownKeys(value).forEach(key => {
        result[key] = deepClone(value[key], hash);
    });

    return result;
}

// 🧠 Why This Works
// 🔹 WeakMap

// Used to track already cloned objects:

// hash.set(original, clone)

// Prevents infinite recursion in circular references.

// 🔹 Reflect.ownKeys()

// Unlike Object.keys(), it includes:

// String keys

// Symbol keys

// Non-enumerable keys

// So symbol properties are preserved.

// 🔬 Example Test Case

const sym = Symbol("id");

const obj = {
    name: "Harsh",
    date: new Date(),
    map: new Map([["a", 1]]),
    set: new Set([1, 2, 3]),
    fn: function () { return "hello"; },
    [sym]: "symbol value"
};

obj.self = obj; // Circular reference

const cloned = deepClone(obj);

console.log(cloned);
console.log(cloned.self === cloned); // true
console.log(cloned.date instanceof Date); // true
console.log(cloned.map instanceof Map); // true
console.log(cloned.set instanceof Set); // true

// Why use WeakMap instead of Map?

// Answer:

// WeakMap allows garbage collection.

// Prevents memory leaks.

// Keys must be objects (perfect for reference tracking).

// Even this solution does NOT handle:

// RegExp

// Error

// TypedArray

// DOM nodes

// Property descriptors

// Prototype chain preservation

//-----------------------------------------------------------------------

// 💎 Production-Grade Deep Clone

function deepClone(value, hash = new WeakMap()) {
    // 1️⃣ Primitives
    if (value === null || typeof value !== "object") {
        return value;
    }

    // 2️⃣ Circular reference
    if (hash.has(value)) {
        return hash.get(value);
    }

    const type = Object.prototype.toString.call(value);

    let result;

    // 3️⃣ Date
    if (type === "[object Date]") {
        return new Date(value.getTime());
    }

    // 4️⃣ RegExp
    if (type === "[object RegExp]") {
        return new RegExp(value.source, value.flags);
    }

    // 5️⃣ Error
    if (value instanceof Error) {
        result = new value.constructor(value.message);
        result.stack = value.stack;
        hash.set(value, result);
        return result;
    }

    // 6️⃣ Map
    if (value instanceof Map) {
        result = new Map();
        hash.set(value, result);
        value.forEach((v, k) => {
            result.set(deepClone(k, hash), deepClone(v, hash));
        });
        return result;
    }

    // 7️⃣ Set
    if (value instanceof Set) {
        result = new Set();
        hash.set(value, result);
        value.forEach(v => {
            result.add(deepClone(v, hash));
        });
        return result;
    }

    // 8️⃣ TypedArray (Int8Array, Float32Array, etc.)
    if (ArrayBuffer.isView(value)) {
        return new value.constructor(value.buffer.slice(0));
    }

    // 9️⃣ DOM Nodes
    if (typeof Node !== "undefined" && value instanceof Node) {
        return value.cloneNode(true);
    }

    // 🔟 Object / Array with prototype preservation
    result = Array.isArray(value)
        ? []
        : Object.create(Object.getPrototypeOf(value));

    hash.set(value, result);

    // 1️⃣1️⃣ Preserve property descriptors + symbol keys
    Reflect.ownKeys(value).forEach(key => {
        const descriptor = Object.getOwnPropertyDescriptor(value, key);

        if (descriptor.get || descriptor.set) {
            Object.defineProperty(result, key, descriptor);
        } else {
            descriptor.value = deepClone(value[key], hash);
            Object.defineProperty(result, key, descriptor);
        }
    });

    return result;
}

// How would you write a perfect deep clone?

// You say:

// Handle primitives.

// Use WeakMap for circular reference tracking.

// Clone special types separately:

// Date → new Date()

// RegExp → new RegExp()

// Map / Set → iterate

// Error → copy message & stack

// TypedArray → new constructor(buffer.slice())

// DOM → cloneNode(true)

// Preserve prototype via Object.create.

// Preserve descriptors via getOwnPropertyDescriptor.

// Include symbol keys via Reflect.ownKeys.

//--------------------------------------------------------------

// Even this is still not 100% identical to:

// structuredClone()

// Because structuredClone:

// Doesn't clone functions

// Doesn't preserve prototype

// Has transferables

// Is spec-based
