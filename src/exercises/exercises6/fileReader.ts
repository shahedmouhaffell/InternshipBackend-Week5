import { readFile } from "node:fs/promises";
import type { User } from "./types.js";
import { isUser } from "./types.js";

export default async function readUsersFromFile(
  filePath: string,
): Promise<User[]> {
  try {
    const content = await readFile(filePath, "utf-8");

    const parsedData: unknown = JSON.parse(content);

    if (!Array.isArray(parsedData)) {
      throw new Error("JSON data must be an array.");
    }

    if (!parsedData.every(isUser)) {
      throw new Error("Invalid user data in JSON file.");
    }

    return parsedData;
  } catch (error) {
    if (error instanceof SyntaxError) {
      throw new Error("Invalid JSON format.");
    }

    throw error;
  }
}
