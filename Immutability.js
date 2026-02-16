// In JavaScript, because objects and arrays are passed by reference, changing a "copy" often accidentally changes the original.

// 1. Shallow Copy vs. Deep Copy
// Shallow Copy: Only copies the top-level properties. If those properties are objects or arrays, the copy still points to the same memory address as the original.

// Deep Copy: Creates a completely independent clone. Every nested object or array is recursively copied into a new memory space.

const original = { name: "Alice", details: { age: 25 } };

// --- Shallow Copies ---
const shallow1 = { ...original };
const shallow2 = Object.assign({}, original);

shallow1.details.age = 30; 
console.log(original.details.age); // 30 (Oops! The nested object was shared)

// --- Deep Copies ---
// Method A: The "Quick & Dirty" (Loses functions, Dates, and undefined)
const deep1 = JSON.parse(JSON.stringify(original));

// Method B: Modern Native API (Supported in most modern environments)
const deep2 = structuredClone(original);

// Manual deepClone implementation (Interview Favorite)

function deepClone(obj) {
    if (obj === null || typeof obj !== "object") return obj;
    
    const clone = Array.isArray(obj) ? [] : {};
    for (let key in obj) {
        clone[key] = deepClone(obj[key]); // Recursive call
    }
    return clone;
}

//-----------------------------------------------------------------------------------

// 2. Object.freeze vs. Object.seal
// Both methods prevent an object from being modified, but they have different "levels" of restriction.

// Feature,Object.seal(),Object.freeze()
// Add new properties?,No,No
// Delete properties?,No,No
// Change existing values?,Yes,No
// Configurable?,No,No

const user = { name: "Bob" };

Object.seal(user);
user.name = "Charlie"; // Works!
delete user.name;      // Fails silently (or throws in strict mode)

Object.freeze(user);
user.name = "Dave";    // Fails! The value is now locked.

//-----------------------------------------------------------------------------------------

// Q1: The "Nested Freeze" Trap
// Does Object.freeze() make an entire object tree immutable?
// Answer: No. Object.freeze is shallow.

const config = { db: { host: "localhost" } };
Object.freeze(config);
config.db.host = "127.0.0.1"; 
console.log(config.db.host); // "127.0.0.1"

// The db object itself cannot be replaced, but its internal properties can still be changed. To make it truly immutable, you need a recursive "Deep Freeze" function.

//--------------------------------------------------------------------------------------------

// Q2: const vs Object.freeze()
// If I use const, do I need Object.freeze()?
// Answer: Yes, if you want the data to be immutable.

// const prevents reassignment (you can't do arr = [1,2]).

// Object.freeze() prevents mutation (you can't do arr.push(3)).

//--------------------------------------------------------------------------------------------

// Q3: How do you check if an object is frozen or sealed?
// Answer: JavaScript provides utility methods for this:

Object.isFrozen(obj);
Object.isSealed(obj);
Object.isExtensible(obj); // Returns false if frozen or sealed

//-------------------------------------------------------------------------------------

// Comparison Table: Level of Protection

// Operation,Normal Object,Object.preventExtensions(),Object.seal(),Object.freeze()
// Modify Value,Allowed,Allowed,Allowed,Blocked
// Add Prop,Allowed,Blocked,Blocked,Blocked
// Delete Prop,Allowed,Allowed,Blocked,Blocked