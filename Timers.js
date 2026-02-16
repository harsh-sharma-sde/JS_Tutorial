// Timers in JavaScript are managed by the browser (Web APIs) or the Node.js runtime. They don't actually pause the execution of your code; they schedule a callback to be pushed to the Macrotask Queue after a specific delay.

// 1. setTimeout vs. setInterval
// setTimeout(fn, delay): Executes the function once after the delay.

// setInterval(fn, delay): Executes the function repeatedly at every fixed delay interval.

// How to stop them
// Both functions return a unique Timer ID (a number). You pass this ID to clearTimeout or clearInterval to cancel the execution.

const timerId = setTimeout(() => console.log("Won't run"), 5000);
const intervalId = setInterval(() => console.log("Ticking..."), 1000);

clearTimeout(timerId); 
clearInterval(intervalId); // Stops the ticking

//---------------------------------------------------------------------------

// 2. Recursive setTimeout vs. setInterval
// This is a common architectural choice. Instead of using setInterval, you can have a setTimeout call itself at the end of its execution.

// The Key Difference: Execution Gap
// setInterval: Schedules the next call exactly $X$ms after the start of the previous call. It doesn't care if the function body takes a long time to run.
// Recursive setTimeout: Schedules the next call only after the current code finishes. This guarantees a fixed gap of silence between executions.

// setInterval: If the code takes 600ms to run, and interval is 1000ms, 
// the next run starts only 400ms after the first one finishes.
setInterval(() => {
    heavyWork(); 
}, 1000);

// Recursive setTimeout: Guarantees exactly 1000ms of rest 
// regardless of how long heavyWork() takes.
setTimeout(function run() {
    heavyWork();
    setTimeout(run, 1000);
}, 1000);

//-------------------------------------------------------------------------

// Q1: The "Busy" Thread
// What happens if you setInterval for 100ms, but the code inside the loop takes 500ms to run?
// Answer: The browser doesn't "stack" identical intervals. If the interval fires and the previous one is still in the Call Stack, the browser skips that specific "tick." However, once the stack clears, the next interval might run immediately, causing them to "bunch up" without any gap.

// Q2: Minimum Delay
// What is the output of setTimeout(() => console.log("Hi"), 0)? Is it actually 0ms?
// Answer: No. In most browsers, once you nest timers more than 5 levels deep, the HTML5 spec enforces a minimum delay of 4ms. Additionally, 0ms just means "as soon as the stack and microtasks are clear."

// Q3: this Context in Timers
// What will this log?

const obj = {
    name: "Gemini",
    greet() {
        setTimeout(function() {
            console.log(this.name);
        }, 1000);
    }
};
obj.greet();

// Answer: undefined (or error in strict mode).
// The callback in setTimeout is executed by the global window object.
// Fix: Use an arrow function or .bind(this) to preserve the context.

// Q4: Passing Arguments
// How do you pass arguments to a setTimeout callback without using a wrapper function?
// Answer: You can pass them as additional parameters after the delay.

setTimeout((msg) => console.log(msg), 1000, "Hello World");

// Performance Tip
// If you are doing animations, avoid setInterval or setTimeout. Instead, use requestAnimationFrame. It syncs with the browser's refresh rate (usually 60fps), leading to smoother visuals and better battery life on mobile devices.