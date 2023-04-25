import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { UNIANEST_CATEGORIES } from '../unianest.constants';

@Component({
  selector: 'app-category-detail',
  templateUrl: './category-detail.component.html',
  styleUrls: ['./category-detail.component.scss'],
})
export class CategoryDetailComponent  implements OnInit {
  name = '';
  datatable: string[][] = [];
  footnotes: string[] = [];
  constructor(private route: ActivatedRoute) {
    this.route.params
    .subscribe(param => {
      const item = UNIANEST_CATEGORIES.find(e => e.id===Number(param['id']))
      if(!item) {
        this.datatable = [];
        this.footnotes = [];
        this.name = '';
        return;
      }
      this.datatable = item.datatable || [];
      this.footnotes = item.footnotes || [];
      this.name = item.value;
    })
  }

  ngOnInit() {}

}
