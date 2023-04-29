import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ReferenceDateCalculatorService {
  _age?: number;
  _weight?: number;
  weightError = ''
  ageError = ''

  constructor() { }

  get age(): number | undefined {
    return this._age;
  }

  public set age(v : number | undefined ) {
    if(!v || isNaN(v) || Number(v) < 0 || Number(v) > 12)  {
      this.ageError = 'O valor deve ser numérico de 0-12';
    } else {
      this._age = v;
      this.ageError = ''
    }
  }

  get weight(): number | undefined  {
    return this._weight;
  }

  public set weight(v : number | undefined ) {
    this._weight = v;
  }

}
