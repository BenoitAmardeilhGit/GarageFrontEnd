import { CarModel } from "../entities/car";
import type { GetCarsUseCase } from "../useCase/GetCarsUseCase";

export class CarController{

  constructor(private readonly getCarsUseCase: GetCarsUseCase){}

  async getCars(): Promise<CarModel[]>{
    return await this.getCarsUseCase.execute();
  }
}