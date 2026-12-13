interface BookingResult {
    subTotal: number;
    discountAmount: number;
    priceAfterDiscount: number;
    finalPrice: number;
    discountPercentage: number;
    numberOfDays: number;
    dailyRate: number;
}

export function calculateBookingPrice ( dailyRate : number, numberOfDays : number, discountPercentage : number, bookingFee : number) : BookingResult {
    if (dailyRate <= 0 || numberOfDays <= 0 || bookingFee < 0 || numberOfDays % 1 !== 0) {
        throw new Error("Error: All input values must be non-negative numbers, and number of days must be a whole number.");
    }
    if (discountPercentage > 100 || discountPercentage < 0) {
        throw new Error("Error: Discount percentage must be between 0 and 100.");
    }

    const subTotal = dailyRate * numberOfDays;
    const discountAmount = (discountPercentage / 100) * subTotal;
    const priceAfterDiscount = subTotal - discountAmount;
    const finalPrice = priceAfterDiscount + bookingFee;
    return { subTotal, discountAmount, priceAfterDiscount, finalPrice, discountPercentage, numberOfDays, dailyRate };
}