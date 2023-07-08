import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { ReferenceDateCalculatorService } from './reference-date-calculator.service';

@Component({
  selector: 'app-data-show',
  template: `
    <style>
      .data-show-bar {
        display: flex;
        height: 36px;
        width: 100%;
        align-items: center;
        justify-content: space-between;
        padding-left: 8px;
        background-color: var(--ion-color-secondary);
        margin-bottom: -12px;
      }
      .data-link {
        margin-right: 20px;
        display: block;
      }
      .show-label {
        color: gray;
        font-size: 0.8rem;
      }
      .show-data {
        font-size: 0.8rem;
        font-weight: bold;
      }
    </style>
    <div class="data-show-bar">
      <span>
        <span class="show-label"> Peso: </span>
        <span class="show-data">
          {{ weight }}
        </span>
      </span>
      <span>
        <span class="show-label"> Idade: </span>
        <span class="show-data">
          {{ age }}
        </span>
      </span>
      <a
        class="data-link"
        [routerLink]="['../../dados']"
        [queryParams]="dataUrl"
      >
        <ion-icon name="create-outline"></ion-icon>
      </a>
    </div>
  `,
})
export class DataShowComponent {
  constructor(
    public service: ReferenceDateCalculatorService,
    public router: Router
  ) {}

  get weightStr() {
    if (!this.service.weight.value) return '';
    return this.service.weight.value + ' kg';
  }

  get ageStr() {
    if (!this.service.age.value) return '';

    if (Number(this.service.age.value) == 1)
      return this.service.age.value + ' ano';

    if (Number(this.service.age.value) > 0)
      return this.service.age.value + ' anos';

    return 'menos de 1 ano';
  }

  get weight() {
    return this.weightStr || '-';
  }

  get age() {
    return this.ageStr || '-';
  }

  get backUrl() {
    return this.router.url;
  }

  get dataUrl() {
    return { backUrl: this.backUrl };
  }
}
