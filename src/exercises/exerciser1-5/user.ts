import { timing } from "../exerciser1-5/exercise5.js";

export class UserService {
@timing
  async getUsers(): Promise<string[]> {
    await new Promise((resolve) => setTimeout(resolve, 1000));

    return ["Ahmad", "Sara"];
  }
}
const service = new UserService();

const users = await service.getUsers();