const user = {
    name: "Gemini",
    regular: function() {
        console.log("Regular:", this.name);
    },
    arrow: () => {
        console.log("Arrow:", this.name);
    }
};

user.regular(); // "Regular: Gemini" (called by user object)
user.arrow();   // "Arrow: undefined" (inherits from global/window scope)

// Normal Functions: this refers to the object that called the function. If no object is specified, it defaults to the global object (window in browsers), or undefined in strict mode.

// Arrow Functions: They do not have their own this. Instead, they inherit this from the surrounding (lexical) scope. They "look up" to the parent scope to see what this is.

//------------------------------------------------------------------------------------------------------------------

// 2. Call, Apply, and Bind
// Sometimes you want to manually tell JavaScript exactly what this should be. We use these three methods to "borrow" functions or force a context.

function greet(city, country) {
    console.log(`${this.name} from ${city}, ${country}`);
}

const person = { name: "Alice" };

greet.call(person, "Paris", "France");       // Alice from Paris, France
greet.apply(person, ["Tokyo", "Japan"]);     // Alice from Tokyo, Japan

const fixedGreet = greet.bind(person, "New York", "USA");
fixedGreet(); // Alice from New York, USA

//-----------------------------------------------------------------------------------------------------------------

// Q1: The Method Assignment Trap
// What is the output?

const bot = {
    name: "Robo",
    sayHi() {
        console.log(this.name);
    }
};

const greet = bot.sayHi;
greet();

// Answer: undefined (or error in strict mode).
// When you assign bot.sayHi to greet, you are just copying the function reference. When you call greet(), it’s being called as a standalone function in the global scope, not as a method of bot.
// Fix: const greet = bot.sayHi.bind(bot);

//------------------------------------------------------------------------------------------------------

// Q2: Nested Functions
// What happens here?

const obj = {
    num: 10,
    calculate() {
        setTimeout(function() {
            console.log(this.num);
        }, 100);
    }
};
obj.calculate();

// Answer: undefined.
// The setTimeout callback is executed by the browser environment, not obj. Inside that normal function, this reverts to the global object.
// Fix: Use an arrow function inside setTimeout so it inherits this from calculate().

//------------------------------------------------------------------------------------------------------

// Q3: bind is Forever
// Can you re-bind a function that has already been bound?

function show() { console.log(this.name); }
const m1 = { name: "A" };
const m2 = { name: "B" };

const boundShow = show.bind(m1).bind(m2);
boundShow();

// Answer: "A".
// A function created by .bind() is permanently tied to the first context it was given. Subsequent attempts to re-bind it will fail silently.