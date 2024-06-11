import { Component } from '@angular/core';
import { ReferenceDateCalculatorService } from '../reference-date-calculator.service';

@Component({
  selector: 'app-rcp-drugs',
  templateUrl: './rcp-drugs.component.html',
  styleUrls: ['./rcp-drugs.component.scss'],
})
export class RcpDrugsComponent {
  constructor(public service: ReferenceDateCalculatorService) {}

  get weight() {
    return this.service.weightLabel;
  }

  get age() {
    return this.service.ageLabel;
  }

  get epinefrina() {
    const max = 1;
    const dose = 0.01;
    const calculated = dose * this.service.weight;
    const result = calculated > max ? max : calculated;
    return  (result + 'mg').replace('.', ',')
  }

  get atropina() {
    const max = 0.5;
    const dose = 0.02;
    const calculated = dose * this.service.weight;
    const result = calculated > max ? max : calculated;
    return  (result + 'mg').replace('.', ',')
  }

  get presentCard() {
    console.log(this.service.weight)
    return this.service.weight > 0;
  }
}
