import { CarsView } from "../../ui/pages/CarsView";
import { CarController } from "../controllers/CarControllers";
import { CarRequest } from "../requests/CarRequest";
import type { RouterHandler } from "../routers/Router";
import { GetCarsUseCase } from "../useCase/GetCarsUseCase";

export class CarsHandler implements RouterHandler{

  constructor(){}

  async handler(){
    console.log('handler')
    const request = new CarRequest();
    const carsUseCase = new GetCarsUseCase(request);
    const factory = new CarController(carsUseCase);
    const cars = await factory.getCars();
    const view = new CarsView(cars);
    (document.querySelector("#body-container") as HTMLElement).innerHTML = view.render();
  }
}