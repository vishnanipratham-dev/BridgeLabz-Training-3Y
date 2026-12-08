"use strict";

// Q5: Ride-sharing application with User, Driver and Trip classes.
class User {
    constructor(name, rating) {
        this.name = name;
        this.rating = rating;
    }
}

class Driver extends User {
    constructor(name, rating, vehicle) {
        super(name, rating);
        this.vehicle = vehicle;
    }
}

class Trip {
    constructor(fromLocation, toLocation, distance) {
        this.fromLocation = fromLocation;
        this.toLocation = toLocation;
        this.distance = distance;
    }

    calculateFare() {
        if (this.distance === undefined || this.distance === null ||
            !Number.isFinite(this.distance) || this.distance < 0) {
            throw new Error("Trip distance must be provided and cannot be negative.");
        }

        const farePerKm = 15;
        return this.distance * farePerKm;
    }
}

console.log("Q5: RIDE-SHARING APPLICATION");
const driver = new Driver("Rohan", 4.8, "Blue Sedan");
console.log(`Driver: ${driver.name}, Rating: ${driver.rating}, Vehicle: ${driver.vehicle}`);

try {
    const trip = new Trip("College", "Railway Station", 12);
    console.log(`Trip: ${trip.fromLocation} to ${trip.toLocation}`);
    console.log(`Fare: ₹${trip.calculateFare()}`);

    const invalidTrip = new Trip("Home", "Market", -5);
    console.log(invalidTrip.calculateFare());
} catch (error) {
    console.log("Trip error:", error.message);
}
