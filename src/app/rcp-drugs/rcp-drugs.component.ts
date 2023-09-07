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
}
