import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ReferenceDateCalculatorService } from '../reference-date-calculator.service';

@Component({
  selector: 'app-data-reference',
  templateUrl: './data-reference.component.html',
  styleUrls: ['./data-reference.component.scss'],
})
export class DataReferenceComponent implements OnInit {
  backUrl = '';
  constructor(
    public service: ReferenceDateCalculatorService,
    public route: ActivatedRoute
  ) {}

  ngOnInit() {
    this.route.queryParams.subscribe((params) => {
      const { backUrl } = params;
      if (backUrl) {
        this.backUrl = backUrl;
      } else {
        this.backUrl = '';
      }
    });
  }

  get unit() {
    return this.service.unitModel.value;
  }
}
