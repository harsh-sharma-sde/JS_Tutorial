// Event propagation is the journey an event takes through the DOM tree. When you click a button, you aren't just clicking the button; you’re clicking every ancestor it sits inside (like the div, the body, and the window).

// 1. Bubbling vs. Capturing
// There are three phases to an event's life cycle:

// Capturing Phase: The event goes down from the window to the target element.

// Target Phase: The event reaches the element you clicked.

// Bubbling Phase: The event "bubbles" back up from the target element to the window.

// Default Behavior: Almost all event listeners (addEventListener) trigger during the Bubbling Phase.

parent.addEventListener("click", () => console.log("Parent"), true); // true = Capture
child.addEventListener("click", () => console.log("Child"));        // default = Bubble

// Clicking the child logs: 
// 1. "Parent" (Caught on the way down)
// 2. "Child" (Target)

//-----------------------------------------------------------------------------------------------

// 2. Event Delegation
// Instead of attaching 100 listeners to 100 buttons (which consumes massive memory), you attach one listener to the parent. Because of bubbling, the parent can "catch" events coming from any of its children.

// Why use it?
// Memory Efficiency: One listener vs. many.

// Dynamic Elements: If you add a new button via JavaScript, it automatically works because the parent is already listening.

// Selecting the <ul> instead of every <li>
document.getElementById("myList").addEventListener("click", (e) => {
    if (e.target.tagName === "LI") {
        console.log("Item clicked:", e.target.innerText);
    }
});

//-------------------------------------------------------------------------------------------------

// 3. Stopping the Flow
// e.stopPropagation(): Stops the event from moving further up or down the chain.

// e.stopImmediatePropagation(): If multiple listeners are on the same element, this stops the current one and prevents the others from firing.

// e.preventDefault(): Does NOT stop propagation; it just stops the browser's default action (like a link opening or a form submitting).

//-------------------------------------------------------------------------------------------------

// Q1: The "Non-Bubbling" Events
// Do all events bubble?
// Answer: No. Focus, Blur, Load, and Scroll do not bubble. If you want to use delegation for focus, you must set the useCapture flag to true.

//---------------------------------------------------------------------------------------------------

// Q2: Target vs. CurrentTarget
// What is the difference between e.target and e.currentTarget?
// Answer: * e.target: The exact element that triggered the event (the button you clicked).

// e.currentTarget: The element the listener is attached to (the parent div that caught the event).

//-----------------------------------------------------------------------------------------------------

// Q3: Performance Benchmarking
// Question: You have a table with 10,000 rows. How would you handle a click on any cell?
// Answer: Use Event Delegation on the <table> element.

// Why? Attaching 10,000 listeners would significantly increase the browser's memory footprint and slow down the initial page load. Delegation keeps the memory usage constant regardless of row count.

//------------------------------------------------------------------------------------------------------

// Q4: StopPropagation vs. PreventDefault
// Does e.stopPropagation() prevent a checkbox from being checked?
// Answer: No. It only stops the event from reaching other elements. To stop the checkbox from physically checking, you must use e.preventDefault().

//----------------------------------------------------------------------------------------------------

// Efficiency Comparison

// Approach,Memory Usage,Management Complexity
// Direct Binding,High (O(n)),Hard (Must bind new elements)
// Event Delegation,Low (O(1)),Easy (Implicitly handles new elements)