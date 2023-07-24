import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { NavController } from '@ionic/angular';
import {
  IUnianestCategory,
  IUnianestItems,
  UNIANEST_CATEGORIES,
  UNIANEST_ITEMS,
} from '../unianest.constants';

@Component({
  selector: 'app-category-detail',
  templateUrl: './category-detail.component.html',
  styleUrls: ['./category-detail.component.scss'],
})
export class CategoryDetailComponent implements OnInit {
  name = '';
  items: IUnianestItems[] | undefined = [];
  fileItem: IUnianestCategory | undefined = undefined;

  constructor(private route: ActivatedRoute, private router: NavController) {
    this.route.params.subscribe((param) => {
      this.name = '';
      this.items = [];
      this.fileItem = undefined;
      let item = UNIANEST_CATEGORIES.find((e) => e.id === Number(param['id']));
      if (!item) {
        const subCategories = UNIANEST_CATEGORIES.find((e) =>
          e?.subCategories?.map((i) => i.id).includes(Number(param['id']))
        )?.subCategories;

        item = subCategories?.find((e) => e?.id === Number(param['id']));
      }

      if (item?.filename) {
        this.fileItem = item;
        window.open('../../assets/' + item.filename, '_blank');
        this.router.navigateBack(['/categorias']);
        return;
      }

      if (!item || !item.items) {
        this.items?.forEach((e) => {
          e.datatable = [];
          e.footnotes = [];
        });
        this.name = item?.value || '';
        return;
      }

      item.items.forEach((id) => {
        const i = UNIANEST_ITEMS.find((e) => e.id === id);
        if (i) {
          this.items?.push(i);
        }
      });
      this.name = item.value;
    });
  }

  public toastButtons = [
    {
      text: 'Fechar',
      role: 'cancel',
      handler: () => {},
    },
  ];

  ngOnInit() {}

  shoudSkip(item: string) {
    const skipItems = ['Jejum'];
    return skipItems.includes(item) ? '' : item;
  }
}
