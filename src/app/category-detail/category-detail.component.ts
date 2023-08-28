import { Component, Input } from '@angular/core';
import { IUnianestCategory, IUnianestItems } from '../unianest.constants';

@Component({
  selector: 'app-category-detail',
  templateUrl: './category-detail.component.html',
  styleUrls: ['./category-detail.component.scss'],
})
export class CategoryDetailComponent {
  @Input() items: IUnianestItems[] | undefined = [];
  @Input() fileItem: IUnianestCategory | undefined = undefined;

  shoudSkip(item: string) {
    const skipItems = ['Jejum'];
    return skipItems.includes(item) ? '' : item;
  }
}
