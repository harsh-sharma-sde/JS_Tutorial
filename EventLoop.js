// The Event Loop is the secret sauce that allows JavaScript to be "non-blocking" even though it is single-threaded. It’s like a conductor managing different lines of people waiting to get on a stage.

// 1. The Architecture
// To understand the execution order, you have to visualize these four areas:

// Call Stack: Where your code is currently executing (Last-In, First-Out).

// Web APIs: Where long-running tasks (like timers or fetch requests) hang out while they wait.

// Microtask Queue: The "Fast Track" queue. Tasks here are executed immediately after the current stack is empty, before anything else.

// Macrotask Queue: The "Standard" queue. Tasks here wait for the Call Stack and the Microtask Queue to be completely empty.

// 2. The Execution Priority
// The Event Loop follows a very strict hierarchy:

// Synchronous Code: Executes first in the Call Stack.

// Microtasks: (Promises.then, queueMicrotask, MutationObserver).

// Render: The browser may attempt to re-render the UI.

// Macrotasks: (setTimeout, setInterval, setImmediate, I/O).

console.log("Start"); // 1. Synchronous

setTimeout(() => {
    console.log("Timeout"); // 4. Macrotask
}, 0);

Promise.resolve().then(() => {
    console.log("Promise"); // 3. Microtask
});

console.log("End"); // 2. Synchronous

// Output: Start → End → Promise → Timeout


// 3. Microtasks vs. Macrotasks
// The most important rule: The Microtask Queue must be completely emptied before the Event Loop moves to the next Macrotask.

// If a Microtask schedules another Microtask, the Event Loop will keep running them until the queue is zero. This can actually "starve" the Macrotask queue (and the UI) if you aren't careful.

// Q1: The Zero-Second Delay
// Does setTimeout(fn, 0) mean the function runs after 0 milliseconds?
// Answer: Not exactly. It means the function is added to the Macrotask queue as soon as possible. However, it must still wait for:

// All synchronous code to finish.

// All currently pending Microtasks to finish.

// Its turn in the Macrotask queue.

//----------------------------------------------------------------------------

// Q2: Mixed Execution Order
// What is the output of this code?

console.log("A");

setTimeout(() => console.log("B"), 0);

Promise.resolve(console.log("Z")).then(() => {
    console.log("C");
    return Promise.resolve();
}).then(() => {
    console.log("D");
});

console.log("E");

//-----------------------------------------------------------------------------------

// Q3: Async/Await Behavior
// What happens here?

async function foo() {
    console.log(1);
    await bar();
    console.log(2);
}

async function bar() {
    console.log(3);
}

foo();
console.log(4);

// Answer: 1, 3, 4, 2.

// Everything up to the await is synchronous (1 then 3).

// The await keyword pauses foo(), and the rest of the function (console.log(2)) is moved to the Microtask Queue.

// The engine exits foo() and continues with the sync code (4).

// Once sync code is done, it hits the Microtask: 2.

//-----------------------------------------------------------------------------------

// Task Type,Examples,Priority
// Synchronous,"console.log, variable assignment",1st (Immediate)
// Microtask,"Promise.then, await, MutationObserver",2nd (Empty the whole queue)
// Macrotask,"setTimeout, setInterval, I/O",3rd (One at a time)