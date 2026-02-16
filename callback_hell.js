// Callback Hell (also known as the "Pyramid of Doom") is a situation where multiple nested callbacks make code nearly impossible to read, maintain, or debug. It typically occurs when you have several asynchronous operations that depend on the results of the previous one.

// 1. The "Pyramid of Doom" (The Problem)
// Imagine a scenario where you need to:

// Log in a user.

// Get their profile.

// Get their posts.

// Get the comments on the last post.

// Callback Hell Implementation
loginUser(email, password, (user) => {
    getUserProfile(user.id, (profile) => {
        getUserPosts(profile.username, (posts) => {
            getPostComments(posts[0].id, (comments) => {
                console.log(comments);
                // Imagine adding error handling for EVERY step here...
            });
        });
    });
});

//-------------------------------------------------------------------

// 2. Refactoring to Promises
// Promises flatten the pyramid into a "chain." Instead of nesting, we return a promise at each step and handle the result in the next .then().

// Flattened with Promises
loginUser(email, password)
    .then(user => getUserProfile(user.id))
    .then(profile => getUserPosts(profile.username))
    .then(posts => getPostComments(posts[0].id))
    .then(comments => console.log(comments))
    .catch(error => console.error("Something went wrong:", error));

//-------------------------------------------------------------------------

// 3. Refactoring to Async/Await
// This is the cleanest approach. It removes the .then() syntax entirely and allows you to treat asynchronous code as if it were a list of sequential instructions.

// Modern Async/Await
async function getCommentData() {
    try {
        const user = await loginUser(email, password);
        const profile = await getUserProfile(user.id);
        const posts = await getUserPosts(profile.username);
        const comments = await getPostComments(posts[0].id);
        console.log(comments);
    } catch (error) {
        console.error("Clean error handling:", error);
    }
}

//------------------------------------------------------------------------------

// Q1: The "Promisification" Challenge
// Question: How do you convert a standard callback-based function (like Node.js's fs.readFile) into a Promise-based one manually?
// Answer: You wrap the function in the Promise constructor.

function readFilePromise(path) {
    return new Promise((resolve, reject) => {
        fs.readFile(path, (err, data) => {
            if (err) reject(err);
            else resolve(data);
        });
    });
}

//------------------------------------------------------------------------------

// Q2: Parallelism in Refactoring
// Question: In the refactored async/await code above, if getUserPosts and getUserAnalytics (a hypothetical step) don't depend on each other, should you await them one by one?
// Answer: No. If you await them sequentially, you re-introduce "Waterfall" slowness. You should use Promise.all() to trigger them in parallel:

const [posts, analytics] = await Promise.all([getUserPosts(id), getUserAnalytics(id)]);

//--------------------------------------------------------------------------------

// Q3: Error Handling Differences
// Question: In Callback Hell, if the third nested function fails, where does the error go?
// Answer: In traditional callbacks, you have to manually handle the error at every single level (the (err, data) => ... pattern). If you forget one, the error might be swallowed or crash the process. In Promises/Async-Await, a single .catch() or try/catch block can catch an error from any of the preceding steps.

//-------------------------------------------------------------------------------

// Comparison Table: Why Refactor?

// Feature,Callbacks,Promises,Async/Await
// Readability,Poor (Nested),Good (Chained),Excellent (Top-Down)
// Error Handling,Manual at each step,Single .catch(),try/catch
// Coupling,Highly coupled,Decoupled,Decoupled
// Debugging,Hard (Stack traces are messy),Better,Best (Clean line breaks)