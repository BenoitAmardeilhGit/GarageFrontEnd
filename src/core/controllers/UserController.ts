import { UserModel } from "../entities/user";
import type { ApiUserResponse } from "../interfaces/ApiUserResponse";
import type { UserRepository } from "../repository/UserRepository";

export class UserController {
  constructor(private readonly repository: UserRepository) {}

  /**
   * 
   * @returns 
   */
  async getUsers(): Promise<UserModel[]>{
    try {
      const response: ApiUserResponse = await this.repository.get();
      if(response.error) throw new Error(response.message)
      return response.data.map(user => UserModel.create(user));        
    } catch (error) {
      console.log(error);
      throw error;
    }
  }
}
