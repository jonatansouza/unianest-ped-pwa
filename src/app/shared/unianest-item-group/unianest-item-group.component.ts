import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { IUnianestCategory } from 'src/app/unianest.constants';

@Component({
  selector: 'app-unianest-item-group',
  templateUrl: './unianest-item-group.component.html',
  styleUrls: ['./unianest-item-group.component.scss'],
})
export class UnianestItemGroupComponent  implements OnInit {
  isOpen = false;
  @Input() category?: IUnianestCategory;
  @Output() nav = new EventEmitter<number>();
  constructor() { }

  ngOnInit() {}

  toggle() {
    if(!this?.category?.subCategories?.length) {
      this.nav.emit(this.category?.id);
      return;
    }
    this.isOpen = !this.isOpen;
  }

  subCategoryClicked(id: number) {
    this.nav.emit(id);
  }
}
