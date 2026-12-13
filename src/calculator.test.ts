import { test } from "node:test";
import assert from "node:assert/strict";
import { calculateBookingPrice } from "./calculator.js";

test("Calculates the correct booking price", () => {
    const result = calculateBookingPrice(12, 7, 10, 5);

    assert.equal(result.subTotal, 84);
    assert.equal(result.discountAmount.toFixed(2), "8.40");
    assert.equal(result.finalPrice.toFixed(2), "80.60");
});

test("Rejects discounts above 100 percent", () => {
    assert.throws(() => {
        calculateBookingPrice(12, 7, 110, 5);
    });
});

test("Calculate Standard Booking Price", () => {
    const result = calculateBookingPrice(12, 7, 10, 5);

    assert.equal(result.subTotal, 84);
    assert.equal(result.discountAmount.toFixed(2), "8.40");
    assert.equal(result.finalPrice.toFixed(2), "80.60");
});

test("25% Discount on 2 Days Booking", () => {
    const result = calculateBookingPrice(20, 2, 25, 3);

    assert.equal(result.subTotal, 40);
    assert.equal(result.discountAmount.toFixed(2), "10.00");
    assert.equal(result.finalPrice.toFixed(2), "33.00");
});

test("No Discount on 1 Day Booking", () => {
    const result = calculateBookingPrice(12, 1, 0, 5);

    assert.equal(result.subTotal, 12);
    assert.equal(result.discountAmount.toFixed(2), "0.00");
    assert.equal(result.finalPrice.toFixed(2), "17.00");
});

test("100% discount on day 1 booking", () => {
    const result = calculateBookingPrice(17, 1, 100, 5);

    assert.equal(result.subTotal, 17);
    assert.equal(result.discountAmount.toFixed(2), "17.00");
    assert.equal(result.finalPrice.toFixed(2), "5.00");
});

test("Decimal Daily Rate and Booking Fee", () => {
    const result = calculateBookingPrice(12.99, 3, 10, 4.99);

    assert.equal(result.subTotal.toFixed(2), "38.97");
    assert.equal(result.discountAmount.toFixed(2), "3.90");
    assert.equal(result.finalPrice.toFixed(2), "40.06");
});

test("Discount above 100% should throw an error", () => {
    assert.throws(() => {
        calculateBookingPrice(12, 7, 110, 5);
    }, /Error: Discount percentage must be between 0 and 100./);
});

test("Negative discount percentage throws error", () => {
    assert.throws(() => {
        calculateBookingPrice(12, 7, -10, 5);
    
    }, /Error: Discount percentage must be between 0 and 100./);
});

test("Negative daily rate throws error", () => {
    assert.throws(() => {
        calculateBookingPrice(-12, 7, 10, 5);
    }, /Error: All input values must be non-negative numbers, and number of days must be a whole number./);
});

test("Zero booking days throws error", () => {
    assert.throws(() => {
        calculateBookingPrice(12, 0, 10, 5);
    }, /Error: All input values must be non-negative numbers, and number of days must be a whole number./);
});

test("Non-whole number of booking days throws error", () => {
    assert.throws(() => {
        calculateBookingPrice(12, 7.5, 10, 5);
    }, /Error: All input values must be non-negative numbers, and number of days must be a whole number./);
});

test("Negative booking days throws error", () => {
    assert.throws(() => {
        calculateBookingPrice(12, -2, 10, 5);
    }, /Error: All input values must be non-negative numbers, and number of days must be a whole number./);
});

test("Negative booking fee throws error", () => {
    assert.throws(() => {
        calculateBookingPrice(12, 7, 10, -5);
    }, /Error: All input values must be non-negative numbers, and number of days must be a whole number./);
});