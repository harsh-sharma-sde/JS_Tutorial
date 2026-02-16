// Client-side storage allows web applications to save data directly in the user's browser. Choosing the right one depends on how long you need the data to last and how sensitive it is.

// 1. The Big Three: Comparison

// Feature,localStorage,sessionStorage,Cookies
// Capacity,~5MB - 10MB,~5MB,~4KB (Tiny)
// Expiration,Never (must be deleted),When tab/session ends,Manually set (or session)
// Scope,Same Origin,Same Tab/Window,Same Origin + Path
// Sent to Server,No,No,Yes (with every request)
// Security,Accessible via JS,Accessible via JS,HttpOnly flag prevents JS access

//--------------------------------------------------------------------------------

// 2. Practical Examples
// LocalStorage: Persistence
// Perfect for user preferences like "Dark Mode" that should remain even if the computer restarts.

localStorage.setItem('theme', 'dark');
const currentTheme = localStorage.getItem('theme');

//---------------------------------------------------------------------

// SessionStorage: Temporary
// Ideal for a multi-step form. If the user accidentally refreshes the page, the data stays, but if they close the tab, it's wiped.

sessionStorage.setItem('formStep', '2');

//------------------------------------------------------------------------

// Cookies: Authentication
// Used primarily for session IDs. Because they are sent to the server automatically, the server knows who you are without you manually attaching a token to every fetch call.

//-----------------------------------------------------------------------

// 3. Security & Scope
// Same-Origin Policy: All three are restricted by origin (Protocol + Domain + Port). site.com cannot see storage from another.com.

// XSS (Cross-Site Scripting): If a hacker runs a script on your page, they can steal everything in localStorage.

// CSRF (Cross-Site Request Forgery): This is a specific risk for Cookies. Since they are sent automatically, a malicious site could trick a user's browser into performing an action on your site using their credentials.

//-------------------------------------------------------------------------

// Q1: The "New Tab" Mystery
// If I open a new tab with the same URL, does it share sessionStorage with the first tab?
// Answer: No. Each tab has its own unique session. However, if you "Duplicate" a tab or use window.open(), some browsers will copy the session state to the new tab, but they remain independent after that. localStorage is shared across all tabs of the same origin.

//-----------------------------------------------------------------------

// Q2: Why use LocalStorage over Cookies for large data?
// Answer: Two reasons:

// Performance: Cookies are sent to the server with every single HTTP request (images, scripts, CSS). Sending 5MB of data in a cookie would cripple your network performance.
// +1

// Capacity: Cookies are limited to 4KB; localStorage gives you roughly 1,250 times more space.

//----------------------------------------------------------------------------

// Q3: How do you make a Cookie "Secure"?
// Answer: Use these flags:

// HttpOnly: Prevents JavaScript from reading the cookie (stops XSS theft).

// Secure: Ensures the cookie is only sent over HTTPS.

// SameSite=Strict: Prevents the cookie from being sent in cross-site requests (stops CSRF).

// Frontend deployed at: https://dashboard.mycompany.com
// Backend: https://api.mycompany.com

// This is:

// Same-Site ✅

// Cross-Origin ❌ (subdomain difference)

// So:

// CORS required

// Cookies can use SameSite=Lax

//-------------------------------------------------------------------------

// Q4: Storage Events
// Can one tab "listen" to changes made in localStorage by another tab?
// Answer: Yes. You can use the window.addEventListener('storage', ...) event. This triggers in all other tabs of the same origin when a storage value is updated, allowing for cross-tab synchronization.

//-----------------------------------------------------------------------

// Which to use?
// User UI Preferences? localStorage.

// Temporary Form Data? sessionStorage.

// Auth Tokens / Session IDs? Cookies (with HttpOnly).