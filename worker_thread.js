// JavaScript is single-threaded, meaning it can only do one thing at a time. While async/await handles I/O-heavy tasks (like waiting for a database) without blocking, it can't help with CPU-heavy tasks (like calculating Pi to a million digits or processing images). For that, we need Worker Threads.

// Worker Threads allow you to run JavaScript in parallel on separate threads, taking advantage of multi-core CPUs without freezing the main UI thread.

// 1. How it Works
// The "Main Thread" handles the UI and user interactions. When a heavy task comes up, it spawns a "Worker Thread." They communicate via Message Passing.

// Main Thread: "Hey, calculate this for me."

// Worker Thread: "Sure. (Calculates in the background). Done! Here is the result."

// main.js

const { Worker } = require('worker_threads');

const worker = new Worker('./worker.js', { workerData: { num: 40 } });

worker.on('message', (result) => {
    console.log(`The result is: ${result}`);
});

worker.on('error', (err) => console.error(err));

// worker.js

const { workerData, parentPort } = require('worker_threads');

function fibonacci(n) {
    if (n < 2) return n;
    return fibonacci(n - 1) + fibonacci(n - 2);
}

const result = fibonacci(workerData.num);
parentPort.postMessage(result); // Send result back

//-----------------------------------------------------------------------------------

// 2. Key Differences: Worker Threads vs. Clusters
// In Node.js, people often confuse these two:

// Feature,Worker Threads,Cluster Module
// Memory,Shares memory (via SharedArrayBuffer),Separate memory for each process
// Best for,CPU-intensive tasks (Calculations),I/O-intensive scaling (Web Servers)
// Overhead,Lightweight,Heavier (spawns new OS processes)

//------------------------------------------------------------------------------------

// 3. Communication: SharedArrayBuffer
// While message passing is standard, it involves "cloning" data, which can be slow for massive datasets. SharedArrayBuffer allows the Main thread and Worker thread to read/write to the same memory space instantly.

// Warning: To prevent both threads from writing at the same time and causing "Race Conditions," we use Atomics.

//-------------------------------------------------------------------------------------

// Q1: Can a Worker Thread access the DOM?
// Answer: No. Only the main thread can access the DOM (in the browser) or the global process object (in Node). Worker threads run in an isolated environment. This prevents "thread-safety" issues that languages like C++ or Java have to deal with.

//---------------------------------------------------------------------------------------

// Q2: Why not just use setImmediate or setTimeout for heavy math?
// Answer: Because they still run on the same single thread. Even if you break a heavy calculation into small chunks with setImmediate, you are still competing with the UI for execution time. Worker Threads move the work to a completely different CPU core.

//----------------------------------------------------------------------------------------

// Q3: What is the cost of spawning a Worker?
// Answer: Spawning a worker is relatively "expensive" in terms of memory and startup time compared to a simple function call.

// Best Practice: Use a Worker Pool. Instead of creating/destroying workers for every task, keep a few workers "alive" and feed them tasks from a queue.

//--------------------------------------------------------------------------------------------

// Q4: Message Passing Performance
// Question: If I send a 1GB object to a worker via postMessage, will it crash my app?
// Answer: It depends. By default, postMessage clones the object (Structured Clone Algorithm), which takes time and doubles memory usage. To avoid this, you should use Transferable Objects (like ArrayBuffer), which "transfer" ownership from one thread to the other with zero-copy overhead.

//------------------------------------------------------------------------------------------

// Comparison: When to use what?

// Task,Use...
// Fetching an API,async / await (I/O)
// Reading a small file,fs.readFile (I/O)
// Image Compression,Worker Threads (CPU)
// Running a High-Traffic Web Server,Cluster (Process Scaling)