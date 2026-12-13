import { calculateBookingPrice } from "./calculator.js";

const customerName = "Misimi";


type Booking = [number, number, number, number];
const bookings : Booking[] = [
    [12, 7, 110, 5],
    [12, 7, 10, 5],
    [20, 2, 25, 3],
    [12, 1, 0, 5],
    [12.99, 3, 10, 4.99]
];

for (const booking of bookings){
    const [dailyRate, numberOfDays, discountPercentage, bookingFee] = booking;
    try {
    const result = calculateBookingPrice(dailyRate, numberOfDays, discountPercentage, bookingFee);

    console.log("Customer:", customerName);
    console.log("Discount percentage:", result.discountPercentage + "%");
    console.log("days booked:", result.numberOfDays);
    console.log("Daily rate:", result.dailyRate.toFixed(2));
    console.log("Subtotal:", result.subTotal.toFixed(2));
    console.log("Discount:", result.discountAmount.toFixed(2));
    console.log("Price after discount:", result.priceAfterDiscount.toFixed(2));
    console.log("Final price:", result.finalPrice.toFixed(2));
    }
    catch (error) {
    if (error instanceof Error) {
        console.error(error.message);
    } else {
        console.error("An unexpected error occurred.");
    }
}
}