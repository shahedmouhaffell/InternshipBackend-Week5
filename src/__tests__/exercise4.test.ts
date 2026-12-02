import { describe, test, expect } from "@jest/globals";

import {
  JsonExporter,
  CsvExporter,
} from "../exercises/exerciser1-5/exercise4.js";

describe("Exporters", () => {
  const users = [
    { id: 1, name: "Ahmad", age: 25 },
    { id: 2, name: "Sara", age: 22 },
  ];

  test("JsonExporter should export data as JSON", () => {
    const exporter = new JsonExporter();

    const result = exporter.export(users);

    expect(result).toBe(JSON.stringify(users));
  });

  test("CsvExporter should export data as CSV", () => {
    const exporter = new CsvExporter();

    const result = exporter.export(users);

    expect(result).toBe("id,name,age\n1,Ahmad,25\n2,Sara,22");
  });

  test("CsvExporter should return an empty string for empty data", () => {
    const exporter = new CsvExporter();

    expect(exporter.export([])).toBe("");
  });

  test("JsonExporter should export an empty array", () => {
    const exporter = new JsonExporter();

    expect(exporter.export([])).toBe("[]");
  });
});
