const customerName = "Misimi";

function calculateBookingPrice ( dailyRate, numberOfDays, discountPercentage, bookingFee) {
    if (dailyRate <= 0 || numberOfDays <= 0 || discountPercentage < 0 || bookingFee < 0 || numberOfDays % 1 !== 0) {
        throw new Error("Error: All input values must be non-negative numbers, and number of days must be a whole number.");
    }
    if (discountPercentage > 100 ) {
        throw new Error("Error: Discount percentage must be between 0 and 100.");
    }

    const subTotal = dailyRate * numberOfDays;
    const discountAmount = (discountPercentage / 100) * subTotal;
    const priceAfterDiscount = subTotal - discountAmount;
    const finalPrice = priceAfterDiscount + bookingFee;
    return { subTotal, discountAmount, priceAfterDiscount, finalPrice, discountPercentage, numberOfDays, dailyRate };
}
const bookings = [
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
    console.error(error.message);
    }
}