import type { UserEntity } from "../entities/user";

export interface ApiUserResponse{
  message: string,
  data: UserEntity[],
  error: boolean,
  errorValue: number
}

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
