import type { CarEntity } from "./car";

/**
 * Représente la structure brute d'un utilisateur
 * (souvent utilisée pour les échanges API / DB)
 */
export interface UserEntity {
  /** Identifiant unique de l'utilisateur */
  id: number;

  /** Identifiant de connexion (username, email, etc.) */
  identifiant: string;

  /** Mot de passe hashé */
  password: string;

  /** Prénom de l'utilisateur */
  firstname: string;

  /** Nom de famille de l'utilisateur */
  lastname: string;

  /** Liste des voitures associées à l'utilisateur */
  car: CarEntity[];

  /** Date de création de l'utilisateur (ISO string) */
  created: string;
}

/**
 * Modèle utilisateur orienté domaine.
 * Encapsule UserEntity et fournit des getters immuables.
 */
export class UserModel {
  /**
   * @param props Données utilisateur
   */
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
   * Crée une nouvelle instance de UserModel
   * @param props Données utilisateur
   * @throws Error si les données sont manquantes
   */
  static create(props: UserEntity): UserModel {
    if (!props) throw new Error("L'utilisateur est manquant");
    return new UserModel(props);
  }

  /**
   * Met à jour l'utilisateur en retournant une nouvelle instance
   * (immutabilité respectée)
   * @param props Nouvelles données utilisateur
   * @throws Error si les données sont manquantes
   */
  update(props: UserEntity): Partial<UserModel> {
    if (!props) throw new Error("L'utilisateur est manquant");
    return new UserModel({ ...this.props, ...props });
  }

  /**
   * Retourne une copie de l'utilisateur au format JSON
   * Utile pour la sérialisation (API, stockage, etc.)
   */
  getJSON(): UserEntity {
    /**
     * VOIR SI LE PASSWORD PEUT ÊTRE EXCLU
     * const { password, ...userWithoutPassword } = this.props;
     * return userWithoutPassword;
     */
    return { ...this.props };
  }
}
