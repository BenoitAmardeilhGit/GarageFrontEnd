import type { RouterHandler } from "../routers/Router";

export class CarsHandler implements RouterHandler{

  constructor(){}

  async handler(){
    (document.querySelector("#body-container") as HTMLElement).innerHTML = "";
    (document.querySelector("#body-container") as HTMLElement).innerHTML = "<h1>Cars</h1>"
  }
}