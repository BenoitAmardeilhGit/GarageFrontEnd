import { UserView } from "../../ui/pages/UsersView";
import { UserController } from "../controllers/UserController";
import type { UserModel } from "../entities/user";
import { UserRequest } from "../requests/UserRequests";
import type { RouterHandler } from "../routers/Router";

export class UsersHandler implements RouterHandler{

  constructor(){}

  async handler(){
    const request = new UserRequest();
    const factory = new UserController(request);
    const users: UserModel[] = await factory.getUsers();
    try {
      const userView = new UserView(users);
      (document.querySelector("#body-container") as HTMLElement).innerHTML = userView.render();
    } catch (error) {
      (document.querySelector("#body-container") as HTMLElement).innerHTML = `
        <h1> Erreur lors du chargement </h1>
      `;
    }
  }
}