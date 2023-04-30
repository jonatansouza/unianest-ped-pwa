import { Injectable } from '@angular/core';
import { FormControl, Validators } from '@angular/forms';

@Injectable({
  providedIn: 'root',
})
export class ReferenceDateCalculatorService {
  age = new FormControl('', [
    Validators.required,
    Validators.pattern('^[0-9]*$'),
    Validators.min(0),
    Validators.max(12),
  ]);
  weight = new FormControl('', [
    Validators.required,
    Validators.pattern('^[0-9]*$'),
    Validators.min(0),
    Validators.max(150),
  ]);

  constructor() {}
}
