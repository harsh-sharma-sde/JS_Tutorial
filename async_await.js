// While Promises saved us from "Callback Hell," async/await saved us from ".then() Hell." Introduced in ES2017, it allows us to write asynchronous code that looks and reads like synchronous code.

// 1. Syntactic Sugar Over Promises
// An async function always returns a Promise. If you return a value that isn't a promise, JavaScript automatically wraps it in one. The await keyword pauses the execution of the function until the promise settles.

// This Promise...
function getData() {
    return Promise.resolve("Data received");
}

// ...is identical in behavior to this:
async function getDataAsync() {
    return "Data received";
}

getDataAsync().then(console.log); // "Data received"

// 2. Error Handling (Try/Catch)
// With .then(), we used .catch(). With async/await, we use standard try/catch blocks. This is cleaner because it allows one block to handle both synchronous and asynchronous errors.

async function fetchData() {
    try {
        const response = await fetch("https://api.example.com/data");
        const data = await response.json();
        return data;
    } catch (error) {
        console.error("The request failed:", error);
    }
}

// 3. Serial vs. Parallel Execution
// This is where most developers accidentally slow down their applications.

// Serial (Slow): Awaiting tasks one by one. The second task doesn't start until the first finishes.

// Parallel (Fast): Starting all tasks at once and then awaiting the results.

// SERIAL: Takes 2 seconds
async function serial() {
    const user = await fetchUser(); // 1s
    const posts = await fetchPosts(); // 1s
}

// PARALLEL: Takes 1 second
async function parallel() {
    const userPromise = fetchUser();
    const postsPromise = fetchPosts();
    
    const [user, posts] = await Promise.all([userPromise, postsPromise]);
}

// Q1: The "Forgetful" Await
// What happens if you call an async function without await?
// Answer: The function will execute, but the code following the call will run immediately without waiting for the async function to finish. The call itself will return a pending promise.

//---------------------------------------------------------------------------

// Q2: The Loop Trap
// What is the difference between these two loops?

// A
ids.forEach(async (id) => {
    await deleteItem(id);
});

// B
for (const id of ids) {
    await deleteItem(id);
}

// Answer: * A: forEach does not wait for promises. It will fire off all deletions nearly simultaneously (parallel-ish) and finish its own execution before the deletions are done.

// B: The for...of loop respects await. it will wait for each deletion to finish before starting the next one (serial).

//----------------------------------------------------------------------------

// Q3: Error Scoping
// Will the catch block catch the error here?

async function trap() {
    try {
        return fetchSomething(); // Note: No 'await'
    } catch (e) {
        console.log("Caught!", e);
    }
}

// Answer: No. Because there is no await, the function returns the promise immediately. The error happens inside the promise later, outside the try/catch scope. To catch it, you must return await fetchSomething();.

//----------------------------------------------------------------------------------

// Feature,Promises (.then),Async/Await
// Readability,"Can lead to ""chaining"" fatigue",Reads like top-to-bottom synchronous code
// Error Handling,.catch(),try/catch
// Debugging,Harder to set breakpoints in chains,Easy; acts like normal synchronous blocks
// Conditionals,Messy inside .then(),Clean; use standard if/else