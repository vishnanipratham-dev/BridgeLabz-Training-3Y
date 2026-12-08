"use strict";
// Arrow functions do not create their own `this`; they use surrounding `this`.
const user = {
    name: "Pratham",
    showNameArrow: () => {
        console.log("Arrow function this.name:", this.name);
        // In this Node.js file, surrounding top-level this has no name property.
    },
    showNameNormal: function () {
        // A normal method gets `this` from the object used before the dot.
        console.log("Normal function this.name:", this.name);
    }
};

console.log("Q3: ARROW FUNCTION AND THIS");
user.showNameArrow();  // undefined
user.showNameNormal(); // Pratham
