"use strict";

// Q8: OnlineTicket inherits MovieTicket and adds a convenience fee.
class MovieTicket {
    constructor(movieName, seatNo, price) {
        this.movieName = movieName;
        this.seatNo = seatNo;
        this.price = price;
    }
}

MovieTicket.prototype.printTicket = function () {
    console.log(`Movie: ${this.movieName} | Seat: ${this.seatNo} | Ticket price: ₹${this.price}`);
};

class OnlineTicket extends MovieTicket {
    constructor(movieName, seatNo, price, convenienceFee) {
        super(movieName, seatNo, price);
        this.convenienceFee = convenienceFee;
    }

    getTotalAmount() {
        return this.price + this.convenienceFee;
    }
}

console.log("Q8: MOVIE TICKET BOOKING");
const onlineTicket = new OnlineTicket("The Adventure", "B12", 250, 30);

onlineTicket.printTicket(); // Inherited from MovieTicket.prototype.
console.log(`Convenience fee: ₹${onlineTicket.convenienceFee}`);
console.log(`Total amount: ₹${onlineTicket.getTotalAmount()}`);
console.log(
    "MovieTicket prototype is in chain:",
    MovieTicket.prototype.isPrototypeOf(onlineTicket)
);
