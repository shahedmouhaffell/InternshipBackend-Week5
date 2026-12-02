import { describe, test, expect } from "@jest/globals";

import readUsersFromFile from "../exercises/exercises6/fileReader.js";
import { ReportGenerator } from "../exercises/exercises6/reportGenerator.js";

// 1. File Reader Tests
describe("readUsersFromFile", () => {
  test("should read users from a JSON file", async () => {
    const users = await readUsersFromFile("./data/users.json");

    expect(users).toHaveLength(3);
    expect(users[0]).toEqual({
      id: 1,
      name: "Ahmad",
      age: 25,
    });
  });

  test("should throw an error if the file does not exist", async () => {
    await expect(readUsersFromFile("./data/missing.json")).rejects.toThrow();
  });

  test("should throw an error for invalid JSON format", async () => {
    await expect(readUsersFromFile("./data/invalid.json")).rejects.toThrow(
      "Invalid JSON format.",
    );
  });

  test("should throw an error if JSON data is not an array", async () => {
    await expect(
      readUsersFromFile("./data/invalid-object.json"),
    ).rejects.toThrow("JSON data must be an array.");
  });

  test("should throw an error if user data is invalid", async () => {
    await expect(
      readUsersFromFile("./data/invalid-users.json"),
    ).rejects.toThrow("Invalid user data in JSON file.");
  });
});

// 2. Report Generator Tests
describe("ReportGenerator", () => {
  const users = [
    { id: 1, name: "Ahmad", age: 25 },
    { id: 2, name: "Sara", age: 22 },
  ];

  test("should generate a report with total items", () => {
    const generator = new ReportGenerator(users);

    const report = generator.generate();

    expect(report).toContain("Total Items: 2");
  });

  test("should include all items in the report", () => {
    const generator = new ReportGenerator(users);

    const report = generator.generate();

    expect(report).toContain(JSON.stringify(users[0]));
    expect(report).toContain(JSON.stringify(users[1]));
  });

  test("should generate a report for empty data", () => {
    const generator = new ReportGenerator([]);

    const report = generator.generate();

    expect(report).toContain("Total Items: 0");
  });
});

// 3. Generic Report Generator Test
describe("Generic ReportGenerator", () => {
  test("should work with different data types", () => {
    const generator = new ReportGenerator([10, 20, 30]);

    const report = generator.generate();

    expect(report).toContain("Total Items: 3");
    expect(report).toContain("10");
    expect(report).toContain("20");
    expect(report).toContain("30");
  });
});
