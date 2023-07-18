import { Component, Input } from '@angular/core';
import { ReferenceDateCalculatorService } from 'src/app/reference-date-calculator.service';
import { IUnianestItems, getDosage } from 'src/app/unianest.constants';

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

  get medicineDosage() {
    if (!this.item || !this.item.metadata) return [];

    return this.item.datatable.slice(this.item?.metadata?.start || 1);
  }

  calculate(params: string[]) {
    var { age, weight } = this.service;
    return getDosage(age, weight, this.item!, params);
  }

  replaceChars(c: string): string {
    return c
      .replace('(P>=,10kg)', '')
      .replace('<small>', '')
      .replace('</small>', '')
      .replace('<br/>', '');
  }
}
