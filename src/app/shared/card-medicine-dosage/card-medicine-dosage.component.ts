import { Component, Input } from '@angular/core';
import { ReferenceDateCalculatorService } from 'src/app/reference-date-calculator.service';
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

  get medicineDosage() {
    if (!this.item || !this.item.metadata) return [];

    return this.item.datatable.slice(1);
  }

  calculate(values: string) {
    const items = values.split(' a ');

    return items
      .map((value) => {
        const v = value
          .replace(this.item?.metadata?.unit || '', '')
          .replace(',', '.');

        const n = v.match(/\d+/g);
        const parsed = Number(n?.join('.')) * this.service.weight;
        return parsed.toFixed(2).replace('.', ',') + ' mg';
      })
      .join(' a ');
  }
}
