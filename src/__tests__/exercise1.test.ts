import { describe, test, expect, beforeEach } from "@jest/globals";
import { Repository } from "../exercises/exerciser1-5/exercise1.js";

interface User {
  id: string;
  name: string;
  email: string;
}

describe("Repository", () => {
  let usersRepository: Repository<User>;

  beforeEach(() => {
    usersRepository = new Repository<User>();
  });

  // add
  test("should add a user", () => {
    const user: User = {
      id: "1",
      name: "Shahed",
      email: "shahed@example.com",
    };

    usersRepository.add(user);

    expect(usersRepository.list()).toEqual([user]);
  });

  // findById
  test("should find a user by id", () => {
    const user: User = {
      id: "1",
      name: "Shahed",
      email: "shahed@example.com",
    };

    usersRepository.add(user);

    expect(usersRepository.findById("1")).toEqual(user);
  });

  test("should return undefined if user does not exist", () => {
    expect(usersRepository.findById("99")).toBeUndefined();
  });

  // list
  test("should return all users", () => {
    const user1: User = {
      id: "1",
      name: "Shahed",
      email: "shahed@example.com",
    };

    const user2: User = {
      id: "2",
      name: "Ahmad",
      email: "ahmad@example.com",
    };

    usersRepository.add(user1);
    usersRepository.add(user2);

    expect(usersRepository.list()).toEqual([user1, user2]);
  });

  test("should return a copy of the items array", () => {
    const user: User = {
      id: "1",
      name: "Shahed",
      email: "shahed@example.com",
    };

    usersRepository.add(user);

    const users = usersRepository.list();
    users.pop();

    expect(usersRepository.list()).toEqual([user]);
  });

  // update
  test("should update an existing user", () => {
    const user: User = {
      id: "1",
      name: "Shahed",
      email: "shahed@example.com",
    };

    const updatedUser: User = {
      id: "1",
      name: "Shahed Updated",
      email: "updated@example.com",
    };

    usersRepository.add(user);

    const result = usersRepository.update("1", updatedUser);

    expect(result).toBe(true);
    expect(usersRepository.findById("1")).toEqual(updatedUser);
  });

  test("should return false if user to update does not exist", () => {
    const updatedUser: User = {
      id: "99",
      name: "Unknown",
      email: "unknown@example.com",
    };

    expect(usersRepository.update("99", updatedUser)).toBe(false);
  });

  // remove
  test("should remove an existing user", () => {
    const user: User = {
      id: "1",
      name: "Shahed",
      email: "shahed@example.com",
    };

    usersRepository.add(user);

    const result = usersRepository.remove("1");

    expect(result).toBe(true);
    expect(usersRepository.findById("1")).toBeUndefined();
  });

  test("should return false if user to remove does not exist", () => {
    expect(usersRepository.remove("99")).toBe(false);
  });
});
