import readUsersFromFile from "./fileReader.js";
import { ReportGenerator } from "./reportGenerator.js";

async function main(): Promise<void> {
  try {
    const filePath = process.argv[2];

    if (!filePath) {
      throw new Error("Please provide a JSON file path.");
    }

    const users = await readUsersFromFile(filePath);

    const generator = new ReportGenerator(users);

    const report = generator.generate();

    console.log(report);
  } catch (error) {
    if (error instanceof Error) {
      console.error("Error:", error.message);
    } else {
      console.error("An unexpected error occurred.");
    }

    process.exitCode = 1;
  }
}

main();
