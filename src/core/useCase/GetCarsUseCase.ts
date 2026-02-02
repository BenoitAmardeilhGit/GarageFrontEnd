import { CarModel } from "../entities/car";
import type { ApiCarResponse, CarRepository } from "../repository/CarRepository";

export class GetCarsUseCase{

  constructor(private readonly repository: CarRepository){}

  async execute(): Promise<CarModel[]>{
    try {
      const cars: ApiCarResponse = await this.repository.get();
      if(cars.error) throw new Error('Impossible de récupérer les données')
      return cars.data.map(car => CarModel.create(car))
    } catch (error) {
      console.log(error);
      throw error;      
    }
  }
}