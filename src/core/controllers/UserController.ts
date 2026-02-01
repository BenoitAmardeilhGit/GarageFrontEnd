import { UserModel } from "../entities/user";
import type { GetUsersUseCase } from "../useCase/GetUsersUseCase";

export class UserController {

  constructor(private readonly getUsersUseCase: GetUsersUseCase) {}

  async getUsers(): Promise<UserModel[]> {
    return await this.getUsersUseCase.execute();
  }
}