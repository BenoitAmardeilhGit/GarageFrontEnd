import type { UserEntity } from "../entities/user";
import type { ApiUserResponse } from "../interfaces/ApiUserResponse";
import type { UserRepository } from "../repository/UserRepository";

export class UserRequest implements UserRepository {
  constructor() {}

  /**
   *
   * @returns
   */
async get(): Promise<ApiUserResponse> {
  const url = "http://localhost:3000/users";

  try {
    const response = await fetch(url);

    if (!response.ok)
      throw new Error("L'utilisateur n'a pas été trouvé.");

    return await response.json();

  } catch (error) {
    if (error instanceof TypeError) {
      console.error(`Serveur injoignable : ${error}`);
      throw new Error("Impossible de contacter le serveur");
    }
    
    throw error;
  }
}

  /**
   *
   * @param user
   */
  add(user: UserEntity) {
    return new Promise(() => {});
  }

  /**
   *
   * @param user
   */
  remove(user: UserEntity): Promise<any> {
    return new Promise(() => {});
  }

  /**
   *
   * @param user
   */
  update(user: UserEntity): Promise<any> {
    return new Promise(() => {});
  }
}
