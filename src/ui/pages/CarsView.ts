import { CarModel, type CarEntity } from "../../core/entities/car";
import { TableComponent } from "../components/table.component";

export class CarsView{

  public cars: CarEntity[];

  constructor(private readonly props: CarModel[]){
    this.cars = props.map(car => car.getJSon())
  }

  render(){
    return `
    <div id="main-container-table">
      <h1>Liste des véhicules</h1>
      <div id="container-table">
        ${
          TableComponent.render(this.cars)
        }
      </div>
    </div>
    `;    
  }
}