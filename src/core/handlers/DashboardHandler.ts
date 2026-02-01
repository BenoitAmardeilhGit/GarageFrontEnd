import { DashboardView } from "../../ui/pages/DashboardView";
import { UserController } from "../controllers/UserController";
import type { UserEntity, UserModel } from "../entities/user";
import { UserRequest } from "../requests/UserRequests";

export class DashboardHandler{

  constructor(){}

  async handler(){
    const request = new UserRequest();
    const factory = new UserController(request);
    const users: UserModel[] = await factory.getUsers();
    try {
    const dashboard = new DashboardView(users);
    (document.querySelector("#body-container") as HTMLElement).innerHTML = dashboard.render();
    } catch (error) {
      (document.querySelector("#body-container") as HTMLElement).innerHTML = `
        <h1> Erreur lors du chargement </h1>
      `;
    }
  }
}