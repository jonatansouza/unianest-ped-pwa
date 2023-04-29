import { Component, OnInit } from '@angular/core';
import { ReferenceDateCalculatorService } from '../reference-date-calculator.service';

@Component({
  selector: 'app-data-reference',
  templateUrl: './data-reference.component.html',
  styleUrls: ['./data-reference.component.scss'],
})
export class DataReferenceComponent  implements OnInit {

  constructor(public service: ReferenceDateCalculatorService) { }

  ngOnInit() {}

  get ageError() {
    return this.service.ageError
  }

  get weightError() {
    return this.service.weightError
  }

}
