import type { UserModel, UserEntity } from "../../core/entities/user";
import { TableComponent } from "../components/table.component";

export class UserView {

  private users: UserEntity[];

  constructor(private readonly props: UserModel[]) {
    this.users = props.map(user => user.getJSON())
  }

  render() {
    return `
    <div id="main-container-table">
      <h1>Liste des utilisateurs</h1>
      <div id="container-table">
        ${
          TableComponent.render(this.users, {
                car: {
                  label: 'Nombre de location',
                  format: (value) => value.length
                },
                created: {
                  label: 'Date de location',
                  format: (value) => {
                    const date = new Date(value)
                    const formate = date.toLocaleDateString("fr-FR");
                    return formate
                  }
                }
            })
        }
      </div>
    </div>
    `;
  }
}
