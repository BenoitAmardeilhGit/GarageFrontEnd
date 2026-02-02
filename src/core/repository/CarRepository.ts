import type { CarEntity } from "../entities/car";

export interface ApiCarResponse{
  message: string,
  data: CarEntity[],
  error: boolean,
  valueError: number
}

export interface CarRepository{

  get(): Promise<ApiCarResponse>;

}