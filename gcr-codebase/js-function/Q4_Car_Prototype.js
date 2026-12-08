"use strict";
// Constructor function creates objects with brand and model properties.
function Car(brand, model) {
    this.brand = brand;
    this.model = model;
}

// A prototype method is shared by all Car objects.
Car.prototype.getDetails = function () {
    console.log(`Car: ${this.brand} ${this.model}`);
};

const firstCar = new Car("Toyota", "Fortuner");
const secondCar = new Car("Honda", "City");

console.log("Q4: CAR PROTOTYPE");
firstCar.getDetails();
secondCar.getDetails();
console.log("Same shared method:", firstCar.getDetails === secondCar.getDetails);
