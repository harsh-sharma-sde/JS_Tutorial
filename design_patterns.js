// Design patterns are reusable solutions to common problems in software design. In JavaScript, these patterns take advantage of the language's unique features like closures, objects, and prototypal inheritance.

// 1. Module Pattern
// The Module pattern uses closures to encapsulate "private" state and expose only a public API. This was the standard for organized code before ES6 modules (import/export) existed.

const BasketModule = (function() {
    // Private variable
    let basket = [];

    // Public API
    return {
        addItem: (item) => basket.push(item),
        getItemCount: () => basket.length,
        getTotal: () => basket.reduce((sum, item) => sum + item.price, 0)
    };
})();

BasketModule.addItem({ name: "Phone", price: 500 });
console.log(BasketModule.getItemCount()); // 1
// console.log(basket); // ReferenceError: basket is not defined

//----------------------------------------------------------------------------------------

// 2. Singleton Pattern
// A Singleton restricts a class or object to one single instance across the entire application. It’s commonly used for shared resources like a Database connection or a Global Store (like Redux).

const Database = (function() {
    let instance;

    function createInstance() {
        return { name: "Primary DB", connectionString: "localhost:5432" };
    }

    return {
        getInstance: function() {
            if (!instance) {
                instance = createInstance();
            }
            return instance;
        }
    };
})();

const db1 = Database.getInstance();
const db2 = Database.getInstance();
console.log(db1 === db2); // true

//---------------------------------------------------------------------------------

// 3. Observer (Pub/Sub) Pattern
// This pattern creates a "one-to-many" relationship. When a "Subject" (Publisher) changes state, all its "Observers" (Subscribers) are notified automatically.

class PubSub {
    constructor() {
        this.events = {};
    }

    subscribe(event, callback) {
        if (!this.events[event]) this.events[event] = [];
        this.events[event].push(callback);
    }

    publish(event, data) {
        if (this.events[event]) {
            this.events[event].forEach(callback => callback(data));
        }
    }
}

const news = new PubSub();
news.subscribe("breaking", (msg) => console.log("Breaking News:", msg));
news.publish("breaking", "JavaScript is awesome!");

//-----------------------------------------------------------------------------------

// 4. Factory Functions
// A Factory function is a function that returns a new object. Unlike classes, they don't require the new keyword and are highly flexible for creating many objects with the same structure but different data.

const createUser = (name, role) => {
    return {
        name,
        role,
        sayHi: () => console.log(`Hi, I'm ${name}, the ${role}`)
    };
};

const admin = createUser("Alice", "Admin");
admin.sayHi(); // "Hi, I'm Alice, the Admin"

//--------------------------------------------------------------------------------------

// Q1: Module vs. ES6 Modules
// What is the difference between the Module Pattern (IIFE) and modern import/export?
// Answer: The Module Pattern is a "runtime" solution—it creates a closure when the code executes. ES6 Modules are "static"—the structure is determined at compile time (or when the file is parsed), allowing for tree-shaking (removing unused code).

//---------------------------------------------------------------------------------------

// Q2: Singleton Vulnerability
// How can you break a Singleton in JavaScript if it's not implemented carefully?
// Answer: If the Singleton is an object exported from a file, an attacker (or a bad test suite) could use Object.assign or Object.setPrototypeOf to mutate the instance. To prevent this, you should use Object.freeze() on the instance before returning it.

//------------------------------------------------------------------------------------------

// Q3: Observer vs. Pub/Sub
// Is there a difference between the Observer and Pub/Sub patterns?
// Answer: Yes, subtly.

// In Observer, the Subject knows who its observers are and maintains a list of them.

// In Pub/Sub, there is a "Message Broker" (like our PubSub class) in the middle. The publisher and subscriber never even know the other exists.

//-----------------------------------------------------------------------------------------

// Q4: Factory vs. Constructor
// Why choose a Factory Function over a Class/Constructor?
// Answer: Factories are not tied to the this keyword, which avoids many common bugs (like losing context in event listeners). They also make it easier to implement private data using closures, which class syntax (prior to the #private field update) couldn't do easily.

//-------------------------------------------------------------------------------------

// Comparison Summary

// Pattern,Goal,Keyword
// Module,Encapsulate and hide complexity,Closure / IIFE
// Singleton,Ensure only one instance exists,State check
// Observer,Synchronize state across many parts,Notification
// Factory,Create objects flexibly,Return object