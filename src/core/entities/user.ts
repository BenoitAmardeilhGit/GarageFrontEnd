import type { CarEntity } from "./car";

export interface UserEntity {
  id: number,
  identifiant: string,
  password: string,
  firstname: string,
  lastname: string,
  car: CarEntity[],
  created: string,
}

export class UserModel {
  constructor(private readonly props: UserEntity) {}

  get id() {
    return this.props.id;
  }

  get identifiant() {
    return this.props.identifiant;
  }

  get password() {
    return this.props.password;
  }

  get firstname() {
    return this.props.firstname;
  }

  get lastname() {
    return this.props.lastname;
  }

  get car() {
    return this.props.car;
  }

  get created() {
    return this.props.created;
  }

  /**
   *
   * @param props
   * @returns
   */
  static create(props: UserEntity) {
    if (!props) throw new Error("L'utilisateur est manquant");
    return new UserModel(props);
  }

  /**
   *
   * @param props
   */
  update(props: UserEntity) {
    if (!props) throw new Error("L'utilisateur est manquant");
    return new UserModel({...this.props, ...props});    
  }

  /**
   *
   * @returns
   */
  getJSON(): UserEntity {
    return { ...this.props };
  }
}
