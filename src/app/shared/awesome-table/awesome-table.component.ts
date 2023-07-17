import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-awesome-table',
  templateUrl: './awesome-table.component.html',
  styleUrls: ['./awesome-table.component.scss'],
})
export class AwesomeTableComponent  implements OnInit {
  @Input() datatable: string[][] = []

  constructor() { }

  get header() {
    if(this.datatable && this.datatable.length) {
      return this.datatable[0];
    }
    return []
  }

  get data() {
    if(this.datatable && this.datatable.length > 1) {
      return this.datatable.slice(1);
    }
    return []
  }

  get extendedContainer() {
    return this.header && this.header.length > 3
  }

  ngOnInit() {}

}
