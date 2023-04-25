import { Component, OnInit } from '@angular/core';
import { NavController } from '@ionic/angular';
import { UNIANEST_CATEGORIES } from '../unianest.constants';

@Component({
  selector: 'app-categories',
  templateUrl: './categories.component.html',
  styleUrls: ['./categories.component.scss'],
})
export class CategoriesComponent  implements OnInit {
  categories = UNIANEST_CATEGORIES;
  constructor(private navCtrl: NavController) { }

  ngOnInit() {}

  nav(id: number) {
    console.log('x')
    this.navCtrl.navigateForward(['categorias/' + id])
  }

}
