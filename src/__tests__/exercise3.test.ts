import { describe, test, expect } from "@jest/globals";
import { paginate } from "../exercises/exerciser1-5/exercise3.js";

describe("paginate", () => {
  const items = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100, 110, 120];

  test("should return the first page", () => {
    const result = paginate(items, 1, 5);

    expect(result.data).toEqual([10, 20, 30, 40, 50]);
    expect(result.page).toBe(1);
  });

  test("should return a middle page", () => {
    const result = paginate(items, 2, 5);

    expect(result.data).toEqual([60, 70, 80, 90, 100]);
  });

  test("should return the last page even if it is not full", () => {
    const result = paginate(items, 3, 5);

    expect(result.data).toEqual([110, 120]);
  });

  test("should calculate total correctly", () => {
    const result = paginate(items, 1, 5);

    expect(result.total).toBe(12);
    expect(result.totalPages).toBe(3);
  });

  test("should return an empty array for an out-of-range page", () => {
    const result = paginate(items, 4, 5);

    expect(result.data).toEqual([]);
  });

  test("should throw an error for an invalid page", () => {
    expect(() => paginate(items, 0, 5)).toThrow();
  });

  test("should throw an error for an invalid limit", () => {
    expect(() => paginate(items, 1, 0)).toThrow();
  });
});
