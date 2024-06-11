import { Injectable } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';

@Injectable({
  providedIn: 'root',
})
export class ReferenceDateCalculatorService {
  referenceForm = new FormGroup({
    ageModel: new FormControl('', [
      Validators.required,
      Validators.pattern('^[0-9]*$'),
      Validators.min(0),
    ]),
    weightModel: new FormControl('', [
      Validators.required,
      Validators.pattern('^[0-9]*$'),
      Validators.min(0),
      Validators.max(150),
    ]),
    unitModel: new FormControl('anos', [Validators.required]),
  });

  constructor() {}

  get ageModel() {
    return this.referenceForm.controls.ageModel;
  }

  get weightModel() {
    return this.referenceForm.controls.weightModel;
  }

  get unitModel() {
    return this.referenceForm.controls.unitModel;
  }

  get weightStr() {
    if (!this.weightModel.value) return '';
    return this.weightModel.value + ' kg';
  }

  get ageStr() {
    if(this.referenceForm.touched && this.age !== undefined && this.age === 0) return 'RN';

    if (!this.age) return '';

    if (this.age >= 12 && this.age <= 23) return '1 ano';

    if (this.age > 12) return Math.trunc(this.age / 12) + ' anos';

    if (this.age === 1) return '1 mês';

    return this.age + ' meses';
  }

  get weightLabel() {
    return this.weightStr || '-';
  }

  get ageLabel() {
    return this.ageStr || '-';
  }

  get valid() {
    return this.referenceForm.valid;
  }

  get age() {
    if (!this.referenceForm.valid) return 0;

    if (this.unitModel.value === 'anos') {
      return Number(this.ageModel.value) * 12;
    }
    return Number(this.ageModel.value);
  }

  get isYear(): boolean {
    return !!this.unitModel.value?.includes('anos');
  }

  get weight() {
    if (!this.referenceForm.valid) return 0;

    return Number(this.weightModel.value);
  }
}
