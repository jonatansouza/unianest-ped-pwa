import { Component, Input } from '@angular/core';
import { ReferenceDateCalculatorService } from 'src/app/reference-date-calculator.service';
import { getDosage, getInverse, inverseMatrixAndFilter } from 'src/app/unianest.calculate';
import { IUnianestItems } from 'src/app/unianest.constants';

@Component({
  selector: 'app-card-medicine-dosage',
  templateUrl: './card-medicine-dosage.component.html',
  styleUrls: ['./card-medicine-dosage.component.scss'],
})
export class CardMedicineDosageComponent {
  @Input() categoryId = '';
  @Input() item: IUnianestItems | undefined;

  constructor(public service: ReferenceDateCalculatorService) {}

  get valid() {
    return this.service.valid && !!this.item && !!this.item.metadata;
  }

  get weight() {
    return this.service.weightLabel;
  }

  get age() {
    return this.service.ageLabel;
  }

  get paramsToInverse(): number {
    if (this.item?.metadata?.unit === 'age') {
      return this.service.age;
    }
    return this.service.weight;
  }

  get medicineDosage() {
    if (!this.item || !this.item.metadata) return [];

    const unit = this.item?.metadata?.unit === 'age' ? 'age' : 'weight';

    if (this.item.metadata.isInverse)
      return inverseMatrixAndFilter(
        this.paramsToInverse,
        unit,
        this.item.datatable
      );

    return this.item.datatable.slice(this.item?.metadata?.start || 1);
  }

  calculate(params: string[]) {
    var { age, weight } = this.service;
    if (this.item?.metadata?.isInverse) return getInverse(params, this.item, weight, age)
    return getDosage(age, weight, this.item!, params);
  }

  replaceChars(c: string): string {
    return c
      .replace('(P>=,10kg)', '')
      .replace('<small>', '')
      .replace('</small>', '')
      .replace('<sup>1</sup>', '')
      .replace('<sup>2</sup>', '')
      .replace('<sup>3</sup>', '')
      .replace('<br/>', '');
  }
}
