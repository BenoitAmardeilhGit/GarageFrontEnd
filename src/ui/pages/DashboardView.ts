import type { UserEntity, UserModel } from "../../core/entities/user";

export class DashboardView {
  constructor(
    private readonly users: UserModel[]
  ) {}

  render(){
    return `
      <div id="container">
        <div id="wrapper">
          <div id="infos-nomber-users" class="tiles">
            <div>
              <h3>NOMBRES DE VEHICULES</h3>
            </div>
            <div class="tiles-data">
              <div>
                <p>${this.users.length}</p>
              </div>
              <div>
                <svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" fill="green" version="1.1" id="Layer_1" viewBox="0 0 512 512" enable-background="new 0 0 512 512" xml:space="preserve">
                <polygon points="245,0 74.3,213.3 202.3,213.3 202.3,512 287.7,512 287.7,213.3 415.7,213.3 "/>
                </svg>
              </div>
            </div>
          </div>
          <div id="infos-nomber-car" class="tiles">
            <div>
              <h3>NOMBRES D'UTILISATEURS</h3>
            </div>
            <div class="tiles-data">
              <div>
                <p>${this.users.length}</p>
              </div>
              <div>
                <svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" fill="red" version="1.1" id="Layer_1" viewBox="0 0 512 512" enable-background="new 0 0 512 512" xml:space="preserve">
                <polygon points="283.7,298.7 283.7,0 198.3,0 198.3,298.7 70.3,298.7 241,512 411.7,298.7 "/>
                </svg>
              </div>
            </div>
          </div>
          <div id="infos-nomber-new-location" class="tiles">
            <div>
              <h3>NOMBRES DE LOCATIONS</h3>
            </div>
            <div class="tiles-data"></div>
          </div>

          <div id="infos-location1" class="tiles">
            <div>
              <h3>Locations</h3>
            </div>
            <div class="tiles-data"></div>
          </div>
          <div id="infos-location2" class="tiles">
            <div>
              <h3>Locations</h3>
            </div>
            <div class="tiles-data"></div>
          </div>

          <div id="infos-car" class="tiles">
            <div>
              <h3>Véhicules</h3>
            </div>
            <div class="tiles-data"></div>
          </div>
          <div id="infos-user" class="tiles">
            <div>
              <h3>Utilisateurs</h3>
            </div>
            <div class="tiles-data"></div>
          </div>
          <div id="infos-new-location" class="tiles">
            <div>
              <h3>Nouvelle locations</h3>
            </div>
            <div class="tiles-data"></div>
          </div>


        </div>
      </div>
    `;
  }
}
