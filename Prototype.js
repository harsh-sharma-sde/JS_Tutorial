// 1. Prototypal Inheritance & The Chain
// When you try to access a property on an object, JavaScript follows a specific path:

// It checks the object itself.

// If not found, it checks the object's prototype.

// If still not found, it checks that prototype's prototype.

// This continues until it reaches null (the end of the chain).

const animal = { eats: true };
const dog = { barks: true };

// Setting dog's prototype to animal
Object.setPrototypeOf(dog, animal);

console.log(dog.barks); // true (found in dog)
console.log(dog.eats);  // true (found in animal - the prototype)

//-----------------------------------------------------------------------------------------

// 2. Creating Polyfills
// A polyfill is a piece of code used to provide modern functionality on older browsers that do not natively support it. We do this by adding methods to the prototype of built-in constructors like Array or String.

// Example: Polyfill for Array.includes
// If a browser doesn't have .includes(), we can write our own:

if (!Array.prototype.includes) {
  Array.prototype.includes = function(element) {
    // 'this' refers to the array the method is called on
    for (let i = 0; i < this.length; i++) {
      if (this[i] === element) return true;
    }
    return false;
  };
}

//------------------------------------------------------------------------------------------

// 3. __proto__ vs prototype
// This is the most common point of confusion in interviews:

// __proto__: An actual property on an instance (object) that points to its prototype.

// prototype: A property on a Constructor Function that becomes the __proto__ of any objects created by that function.

//------------------------------------------------------------------------------------------

// Q1: The Property Shadowing
// What happens if both the object and its prototype have a property with the same name?

const proto = { name: "Proto" };
const obj = Object.create(proto);
console.log(obj.name);
obj.name = "Obj";
console.log(obj.name);
delete obj.name;
console.log(obj.name);

// Answer: "Proto".
// When obj.name is deleted, it is removed from the instance. The next time you access it, JavaScript looks up the chain and finds it in the prototype.

//-----------------------------------------------------------------------------------------------

// Q2: Modification of Built-ins
// Why is it considered bad practice to extend Object.prototype?
// Answer: Because every single object in your application (including third-party libraries) inherits from Object.prototype. If you add a method there, it shows up in for...in loops everywhere and can cause naming collisions or break logic in other libraries. This is called "Polluting the Prototype."

// Q3: Object.create(null)
// What is special about an object created with Object.create(null)?
// Answer: It has no prototype. It won't have standard methods like .toString(), .hasOwnProperty(), or .valueOf(). This is useful for creating "pure" data maps where you don't want any inherited properties interfering with your keys.

// Concept,Description
// Prototype,"The ""blueprint"" object from which other objects inherit."
// [[Prototype]],The internal link to the parent object.
// Chain,The sequence of linked prototypes.
// Shadowing,"When an instance property ""hides"" a prototype property of the same name."