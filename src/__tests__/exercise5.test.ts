import { describe, test, expect, jest } from "@jest/globals";
import { UserService } from "../../src/exercises/exerciser1-5/user.js";

describe("Timing Decorator", () => {
  test("should return the correct result", async () => {
    const service = new UserService();

    const result = await service.getUsers();

    expect(result).toEqual(["Ahmad", "Sara"]);
  });

  test("should log the execution time", async () => {
    const consoleSpy = jest.spyOn(console, "log").mockImplementation(() => {});

    try {
      const service = new UserService();

      await service.getUsers();

      expect(consoleSpy).toHaveBeenCalledWith(
        expect.stringMatching(/getUsers executed in \d+ms/),
      );
    } finally {
      consoleSpy.mockRestore();
    }
  });
});
