export interface CarEntity{
  id: number,
  id_user: number,
  mark: string,
  model: string,
  years: number
}

export class CarModel{
  constructor(private readonly props: CarEntity) {}

  get id() {
    return this.props.id;
  }

  get id_user() {
    return this.props.id_user;
  }

  get mark() {
    return this.props.mark;
  }

  get model() {
    return this.props.model;
  }

  get years() {
    return this.props.years;
  }

  static create(props: CarEntity){
    if(!props) throw new Error('Aucun paramètre !')
    return new CarModel(props)
  }

  getJSon(){
    return {...this.props}
  }
}