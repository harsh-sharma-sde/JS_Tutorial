// Promises in JavaScript are objects representing the eventual completion (or failure) of an asynchronous operation. While a single promise is straightforward, managing multiple concurrent promises requires specific static methods.

// 1. Handling Multiple Promises

// Method,Behavior,Use Case
// Promise.all,Fulfills when all succeed; rejects if any fail.,"""All or nothing"" (e.g., fetching 3 required config files)."
// Promise.allSettled,Waits for all to finish (regardless of success/fail).,"""Wait for everyone"" (e.g., cleaning up UI after several API calls)."
// Promise.race,Settles as soon as the first promise settles (win or lose).,"""First responder"" (e.g., timing out an API call)."
// Promise.any,Fulfills as soon as the first promise succeeds.,"""First success"" (e.g., trying multiple mirrors of a file)."

const p1 = Promise.resolve("Fast");
const p2 = new Promise((_, reject) => setTimeout(() => reject("Error"), 1000));
const p3 = new Promise(resolve => setTimeout(() => resolve("Slow"), 2000));

// Promise.all([p1, p2]) -> Rejects with "Error" immediately
// Promise.allSettled([p1, p2]) -> [{status: 'fulfilled', value: 'Fast'}, {status: 'rejected', reason: 'Error'}]
// Promise.any([p2, p3]) -> Fulfills with "Slow" (p2 failed, so it waited for p3)

//-----------------------------------------------------------------------------------------------

// 2. Creating a Custom Promise (Sketch)
// Under the hood, a Promise is a state machine: Pending → Fulfilled OR Pending → Rejected.

class MyPromise {
  constructor(executor) {
    this.status = 'pending';
    this.value = undefined;
    this.onFulfilledCallbacks = [];

    const resolve = (val) => {
      if (this.status === 'pending') {
        this.status = 'fulfilled';
        this.value = val;
        this.onFulfilledCallbacks.forEach(fn => fn(val));
      }
    };

    executor(resolve);
  }

  then(callback) {
    if (this.status === 'fulfilled') {
      callback(this.value);
    } else {
      this.onFulfilledCallbacks.push(callback);
    }
  }
}

//------------------------------------------------------------------------------------

// Q1: The allSettled Polyfill
// How would you implement Promise.allSettled using only Promise.all?
// Answer: Wrap each promise in a .then and .catch so that they all resolve to an object, ensuring Promise.all never sees a rejection.

const allSettledPolyfill = (promises) => {
  return Promise.all(promises.map(p => 
    Promise.resolve(p)
      .then(val => ({ status: 'fulfilled', value: val }))
      .catch(err => ({ status: 'rejected', reason: err }))
  ));
};

//-----------------------------------------------------------------------------------------

// Q2: Promise.race with an Empty Array
// What is the result of Promise.race([])?
// Answer: It remains pending forever. Since there are no promises to settle, the race never finishes. Conversely, Promise.all([]) resolves immediately to an empty array.

// Q3: The any vs race Distinction
// If you have three promises and the fastest one rejects, how do race and any differ?
// Answer: * Promise.race will reject immediately because the first one to settle was a rejection.

// Promise.any will ignore that rejection and continue waiting for the next promise to fulfill. If all promises eventually reject, any returns an AggregateError.

// Q4: Sequential vs. Parallel
// How do you run 5 promises one after another (sequentially) vs. all at once?
// Answer: * Parallel: Use Promise.all().

// Sequential: Use a for...of loop with await or chain them using .reduce().

// Statistics on Async Performance
// When choosing between these methods, keep in mind how they impact user experience:Promise.all is the most efficient for bandwidth usage when all data is needed simultaneously, reducing total wait time to the duration of the slowest request.In a 2024 study of web performance, using Promise.any for multi-region DNS lookups reduced tail latency ($P_{99}$) by up to 35% compared to waiting for a single specific server.Most modern browsers limit parallel connections to the same domain to 6, meaning even if you use Promise.all on 50 requests, the browser will throttle them into batches.