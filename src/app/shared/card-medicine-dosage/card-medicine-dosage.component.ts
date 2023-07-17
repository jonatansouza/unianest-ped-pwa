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

  getDelimiter(str: string) {
    if(str.includes('+'))
      return '+';
    return 'a'
  }

  calculate(values: string[]) {
    const metadata = this.item?.metadata;
    if(metadata?.method === 'custom')
      return this.custom(this.item?.id ?? '', values);

    const v = values[1];
    const delimiter = this.getDelimiter(v);
    const items = v.split(` ${delimiter} `);

    return items
      .map((value) => {
        const v = value
          .replace(this.item?.metadata?.unit || '', '')
          .replace(',', '.');

        const n = v.match(/\d+/g);
        const parsed = Number(n?.join('.')) * this.service.weight;
        return parsed.toFixed(2).replace('.', ',') + ' mg';
      })
      .join(` ${delimiter} `);
  }

  custom(key: string, line: string[]): string {
    if(key === 'Antibióticos') {
      return this.antibioticos(line)
    }
    return this.anestesicosLocais(line)
  }

  anestesicosLocais(params: string []): string {
    const doses = params.slice(1);
    const concentration = 'Concentração: ' + doses[0].replace('<br/>', ' ');
    const doseWithout = 'Sem Vasoconstrictor: ' + this.simpleCalc(doses[1])
    const doseWith = 'Com Vasoconstrictor: ' + this.simpleCalc(doses[2])
    return concentration + '<br/>'
    + doseWithout + '<br/>'
    + doseWith;
  }

  antibioticos(params: string []): string {
    const doses = params.slice(1);
    const startDose = 'Dose inicial: ' + this.simpleCalc(doses[0])
    if(doses[1].length < 3) {
      return startDose;
    }

    const [dose, each] = doses[1].split('<br/>');
    const addedDose = 'Dose adicional: ' + this.simpleCalc(dose) + ' <br/>' + each;
    return startDose + '<br/>'
      + addedDose
  }

  simpleReplace(str: string) {
    return str.match(/([0-9]|[\,])+?/g)?.join('').replace(',', '.')
  }

  simpleCalc(str: string) {
    const replaced = this.simpleReplace(str);
    if(!replaced)
      return '-'

    const parsed = Number(replaced) * this.service.weight;
    return parsed.toFixed(2).replace('.', ',') + ' mg';
  }
}
