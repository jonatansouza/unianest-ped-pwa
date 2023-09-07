import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import {
  IUnianestCategory,
  IUnianestItems,
  UNIANEST_CATEGORIES,
  UNIANEST_ITEMS,
} from '../unianest.constants';

@Component({
  selector: 'app-category-detail-router',
  template: `
    <ion-toolbar>
      <ion-buttons slot="start">
        <ion-button routerLink="/categorias">
          <ion-icon name="chevron-back-outline"></ion-icon>
        </ion-button>
      </ion-buttons>
      <ion-title style="text-align: center;">{{ name }}</ion-title>
      <ion-buttons slot="end">
        <ion-button id="open-toast" fill="clear" size="small">
          <ion-icon name="information-circle-outline"></ion-icon>
        </ion-button>
      </ion-buttons>
    </ion-toolbar>
    <ion-toast
      trigger="open-toast"
      color="warning"
      position="top"
      message="Para melhor experiência, preencha os dados da criança utilizando o lápis na barra ou acessando ''Dados'' pelo menu inferior"
      [duration]="10000"
      [buttons]="toastButtons"
    ></ion-toast>
    <ion-content color="light">
      <ng-container *ngIf="hasCustomTemplate(); else genericTemplate">
        <!-- BEGIN CUSTOM TEMPLATES-->
        <ng-container [ngSwitch]="name">
          <ng-container *ngSwitchCase="'Drogas'">
            <app-rcp-drugs></app-rcp-drugs>
          </ng-container>
          <ng-container *ngSwitchDefault
            ><app-rcp-chest-compression></app-rcp-chest-compression
          ></ng-container>
        </ng-container>
        <!-- END CUSTOM TEMPLATE-->
      </ng-container>
      <ng-template #genericTemplate>
        <app-category-detail
          [items]="items"
          [fileItem]="fileItem"
        ></app-category-detail>
      </ng-template>
    </ion-content>
  `,
})
export class CategoryDetailRouterComponent {
  name = '';
  items: IUnianestItems[] | undefined = [];
  fileItem: IUnianestCategory | undefined = undefined;

  constructor(private route: ActivatedRoute) {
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
  public hasCustomTemplate() {
    return ['Compressões Torácicas', 'Drogas'].some((e) => e === this.name);
  }
}
