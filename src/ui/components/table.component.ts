type ConlumnConfig = {
  /**
   * Nouvelle valeur de la colonne de la table.
   */
  label: string,

  /**
   * Fonction de callback permettant le formatage de la valeur.
   * 
   * @param value Valeur brute retourner par l'objet passé en paramètre.
   * @returns 
   */
  format: (value: string) => string | number,
}

export class TableComponent{

  constructor(){}

  /**
   * Retourne une table HTML.
   * 
   * @param datas Données à affichées dans la table.
   * @param params Parametres permettant le formatage des valeurs du header ou du body.
   * @returns 
   */
  static render<T extends Record<string, any>>(
    datas: T[], 
    params: Partial<Record<keyof T, ConlumnConfig>> = {}
  ): string {

    const keys = Object.keys(datas[0]) as (keyof T)[]

    const header = keys.map(key => {
      const label = params[key]?.label ?? key as string;
      return `<th> ${label} </th>`;
    }).join('')

    const rows = datas.map(data => {
      const row = keys.map(key => {
        const rowValue = data[key];
        const value = params[key] ? params[key].format(rowValue) : data[key]
        return `<td>${value}</td>`
      }).join('')
      return `<tr> ${row} </tr>`
    }).join('')

    return `
      <table id="users-table">
        <thead>
          <tr> ${ header } </tr>
        </thead>
        <tbody> ${rows} </tbody>
      </table>
    `
  }
}