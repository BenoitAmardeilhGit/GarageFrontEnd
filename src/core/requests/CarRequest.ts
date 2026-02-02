import type { ApiCarResponse, CarRepository } from "../repository/CarRepository";

export class CarRequest implements CarRepository{

  constructor(){}

  async get(): Promise<ApiCarResponse>{
    console.log('ok')
    const url = "http://localhost:3000/cars";

    try {
      const response = await fetch(url);

      if (!response.ok)
        throw new Error("L'utilisateur n'a pas été trouvé .");

      return await response.json();

    } catch (error) {
      if (error instanceof TypeError) {
        console.error(`Serveur injoignable : ${error}`);
        throw new Error("Impossible de contacter le serveur");
      }
      
      throw error;
    }
  }
}