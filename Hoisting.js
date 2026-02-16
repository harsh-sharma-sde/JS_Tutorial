function double(num) {
    return num * 2;
}

var double = 10;

console.log(typeof double); // "number"
console.log(double()); //TypeError: double is not a function

// Why? During hoisting, the function double is put into memory first. Then var double is hoisted (but ignored because the name is already taken). Finally, during execution, double is assigned the value 10, overwriting the function.

//-----------------------------------------------------------------------------------------------------------------

// What is the output of the following?

printName();

var printName = function() {
    console.log("Gemini");
};

// Answer: TypeError: printName is not a function.
// Because printName is declared with var, it is hoisted as undefined. You are essentially trying to do undefined(), which crashes the script. Only function declarations are fully hoisted; function expressions are not.

//--------------------------------------------------------------------------------------------------------------------

// Q3: The Shadowing Crash
// Does this code run?

function test() {
    let a = 10;
    if (true) {
        var a = 20; 
        console.log(a);
    }
}
test();

// Answer: SyntaxError: Identifier 'a' has already been declared.
// This is Illegal Shadowing. The var a tries to hoist to the top of the test() function, but let a is already there. You cannot have a var and let with the same name in the same function scope.