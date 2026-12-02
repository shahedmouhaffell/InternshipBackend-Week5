import { describe, test, expect, jest } from "@jest/globals";
import { retry } from "../exercises/exerciser1-5/exercise2.js";

describe("retry", () => {
  test("should succeed on the first attempt", async () => {
    const fn = jest.fn<() => Promise<string>>().mockResolvedValue("Success");

    const result = await retry(fn, 3, 0);

    expect(result).toBe("Success");
    expect(fn).toHaveBeenCalledTimes(1);
  });

  test("should succeed after a failure", async () => {
    const fn = jest
      .fn<() => Promise<string>>()
      .mockRejectedValueOnce(new Error("First failure"))
      .mockResolvedValue("Success");

    const result = await retry(fn, 3, 0);

    expect(result).toBe("Success");
    expect(fn).toHaveBeenCalledTimes(2);
  });

  test("should throw an error if all attempts fail", async () => {
    const error = new Error("Request failed");

    const fn = jest.fn<() => Promise<string>>().mockRejectedValue(error);

    await expect(retry(fn, 3, 0)).rejects.toThrow("Request failed");

    expect(fn).toHaveBeenCalledTimes(3);
  });
});
