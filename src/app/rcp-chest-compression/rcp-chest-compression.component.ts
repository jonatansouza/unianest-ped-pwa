import { Component } from '@angular/core';
import { ReferenceDateCalculatorService } from '../reference-date-calculator.service';

@Component({
  selector: 'app-rcp-chest-compression',
  templateUrl: './rcp-chest-compression.component.html',
  styleUrls: ['./rcp-chest-compression.component.scss'],
})
export class RcpChestCompressionComponent {
  constructor(public service: ReferenceDateCalculatorService) {}

  get weight() {
    return this.service.weightLabel;
  }

  get age() {
    return this.service.ageLabel;
  }

  get isChild() {
    return this.age === '-' || this.service.age > 12;
  }

  get isBaby() {
    return this.age === '-' || this.service.age <= 12;
  }

  get medicineDosage() {
    return [
      ['Profundidade', '4 cm'],
      ['Frequência', '100 - 120/min'],
      [
        'Razão <br/> (Compressão/Ventilação)',
        '30:2 se 1 socorrista<br/>15:2 se 2 socorristas<br/>20-30/min se via aérea avançada',
      ],
    ];
  }

  get medicineDosage2() {
    return [
      ['Profundidade', '5 cm'],
      ['Frequência', '100 - 120/min'],
      [
        'Razão <br/> (Compressão/Ventilação)',
        '30:2 se 1 socorrista<br/>15:2 se 2 socorristas<br/>20-30/min se via aérea avançada',
      ],
    ];
  }
}
