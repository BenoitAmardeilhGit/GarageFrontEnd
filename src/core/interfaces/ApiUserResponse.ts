import type { UserEntity } from "../entities/user";

export interface ApiUserResponse{
  message: string,
  data: UserEntity[],
  error: boolean,
  errorValue: number
}