import { describe, it, expect } from "vitest";
import { primeNumbers } from "./mathUtils";

describe("primeNumbers", () => {
  it("should return empty array for limit less than 2", () => {
    expect(primeNumbers(0)).toEqual([]);
    expect(primeNumbers(1)).toEqual([]);
    expect(primeNumbers(-5)).toEqual([]);
  });

  it("should return empty array for limit equal to 2", () => {
    expect(primeNumbers(2)).toEqual([]);
  });

  it("should return [2] for limit 3", () => {
    expect(primeNumbers(3)).toEqual([2]);
  });

  it("should return [2, 3] for limit 4", () => {
    expect(primeNumbers(4)).toEqual([2, 3]);
  });

  it("should return [2, 3, 5] for limit 6", () => {
    expect(primeNumbers(6)).toEqual([2, 3, 5]);
  });

  it("should return [2, 3, 5, 7] for limit 10", () => {
    expect(primeNumbers(10)).toEqual([2, 3, 5, 7]);
  });

  it("should return correct primes for limit 20", () => {
    expect(primeNumbers(20)).toEqual([2, 3, 5, 7, 11, 13, 17, 19]);
  });

  it("should return correct primes for limit 30", () => {
    expect(primeNumbers(30)).toEqual([2, 3, 5, 7, 11, 13, 17, 19, 23, 29]);
  });

  it("should return correct primes for limit 50", () => {
    const expected = [
      2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47,
    ];
    expect(primeNumbers(50)).toEqual(expected);
  });

  it("should return correct primes for limit 100", () => {
    const expected = [
      2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67,
      71, 73, 79, 83, 89, 97,
    ];
    expect(primeNumbers(100)).toEqual(expected);
  });

  it("should handle large limits", () => {
    const result = primeNumbers(1000);
    expect(result.length).toBeGreaterThan(0);
    expect(result[0]).toBe(2); // First prime should be 2
    expect(result[result.length - 1]).toBeLessThan(1000); // Last prime should be less than limit
    // Verify all returned numbers are less than the limit
    expect(result.every((num) => num < 1000)).toBe(true);
  });

  it("should only return prime numbers", () => {
    const result = primeNumbers(100);
    // Verify each number in the result is actually prime
    result.forEach((num) => {
      if (num < 2) {
        throw new Error(`Number ${num} is less than 2`);
      }
      for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) {
          throw new Error(`Number ${num} is not prime (divisible by ${i})`);
        }
      }
    });
  });

  it("should return numbers in ascending order", () => {
    const result = primeNumbers(100);
    for (let i = 1; i < result.length; i++) {
      expect(result[i]).toBeGreaterThan(result[i - 1]);
    }
  });

  it("should not include the limit itself in results", () => {
    const limit = 17;
    const result = primeNumbers(limit);
    expect(result).not.toContain(limit);
  });

  it("should return all primes less than the limit", () => {
    const limit = 50;
    const result = primeNumbers(limit);
    const knownPrimes = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47];
    expect(result).toEqual(knownPrimes);
  });
});

