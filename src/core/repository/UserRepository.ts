import type { UserEntity } from "../entities/user";
import type { ApiUserResponse } from "../interfaces/ApiUserResponse";

export interface UserRepository {
  /**
   *
   * @param user
   */
  add(user: UserEntity): Promise<any>;

  /**
   *
   */
  get(): Promise<ApiUserResponse>;

  /**
   *
   * @param user
   */
  remove(user: UserEntity): Promise<any>;

  /**
   *
   * @param user
   */
  update(user: UserEntity): Promise<any>;
}
