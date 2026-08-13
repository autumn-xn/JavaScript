const user = {
    username: "shivam",
    role: "developer"
};

// 1. Modifying/Adding/Deleting properties (ALLOWED)
user.role = "lead developer"; // Modifying an existing property
user.age = 22;                // Adding a new property
// delete user.username;         // Deleting a property

console.table(user); // Output: { role: 'lead developer', age: 22 }

// 2. Reassignment (NOT ALLOWED)
// This attempts to point the 'user' variable to a new object.
// user = { username: "amit", role: "tester" }; // ❌ TypeError: Assignment to constant variable.

const settings = {
        theme: "dark",
        notifications: true
};
Object.freeze(settings); 
// settings.theme = 'legit'; // ❌ This will not change the theme property because the object is frozen
console.table(settings); 

const userr = { name: "Shivam" } // Missing semicolon
;[1, 2, 3].forEach(num => console.log(num))

// ❌ Error: Cannot read properties of undefined (reading 'forEach')
// JavaScript interprets this as:
// const user = { name: "Shivam" }[1, 2, 3].forEach(...)
console.log(3+3); 
console.log("Shivam"); 