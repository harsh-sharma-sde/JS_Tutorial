// The Critical Rendering Path (CRP) is the sequence of steps the browser takes to convert HTML, CSS, and JavaScript into actual pixels on your screen. Optimizing this path is the "holy grail" of web performance.

// 1. The 6 Steps of CRP
// HTML → DOM (Document Object Model): The browser parses HTML and builds a tree of nodes.

// CSS → CSSOM (CSS Object Model): The browser parses CSS and builds a tree representing how elements should be styled.

// Render Tree: The DOM and CSSOM combine.

// Crucial: Elements with display: none are not in the Render Tree. Elements with visibility: hidden are included.

// Layout (Reflow): The browser calculates the exact geometry (position and size) of each visible node relative to the viewport.

// Paint: The browser fills in the pixels (colors, shadows, images, text).

// Composite: If parts of the page were painted on different layers (like a fixed header), the browser flattens them together.

//------------------------------------------------------------------------

// 2. Reflow vs. Repaint
// Understanding the difference between these two is vital for writing high-performance animations.

// Reflow (Layout)
// This happens when you change something that affects the layout or geometry of the page. Because elements affect their neighbors, one small change can cause the browser to re-calculate the entire page.

// Triggers: Changing width, height, margin, padding, border-width, or font-size.

// Cost: Very High. It blocks the main thread.

// Repaint
// This happens when you change the appearance of an element without changing its size or position.

// Triggers: Changing color, background-color, visibility, or outline.

// Cost: Medium. Faster than reflow, but still expensive if done too often.

// The "Golden Rule": If you can, use transform and opacity for animations. These usually skip both Reflow and Repaint, going straight to Compositing (GPU accelerated).

//--------------------------------------------------------------------

// Q1: The display: none vs visibility: hidden Puzzle
// How do these two properties affect the CRP differently?
// Answer: * display: none removes the element from the Render Tree. It causes a Reflow when toggled because the geometry of the page changes.

// visibility: hidden keeps the element in the Render Tree (it still takes up space). Toggling it only causes a Repaint.

//----------------------------------------------------------------------------

// Q2: Layout Thrashing
// What is "Layout Thrashing" and how do you avoid it?
// Answer: It happens when you write to the DOM and then immediately read a layout property (like offsetHeight) in a loop.

// BAD: Each loop forces the browser to Reflow to calculate offsetWidth
for (let i = 0; i < divs.length; i++) {
    const width = divs[i].offsetWidth; // Read (Force Reflow)
    divs[i].style.width = width + 10 + 'px'; // Write
}

// Fix: Read all values first, then write all values (Batching).

//----------------------------------------------------------------------------

// Q3: Why is CSS "Render Blocking"?
// Answer: Because the browser cannot render the page until it has built the CSSOM. If it tried to render before the CSS was ready, you would see a "Flash of Unstyled Content" (FOUC). The browser waits for the CSS to ensure the first paint is accurate.

//------------------------------------------------------------------------------

// Q4: The Script Position
// Why do we put <script> tags at the bottom or use async/defer?
// Answer: HTML parsing is synchronous. When the browser hits a <script> tag, it stops building the DOM to download and execute the script. Placing it at the end ensures the DOM is already built, speeding up the First Contentful Paint.

// Performance Checklist

// Action,Impact
// Change left,Reflow → Repaint → Composite (Slow)
// Change background-color,Repaint → Composite (Better)
// Change transform: translateX(),Composite (Fastest - GPU)