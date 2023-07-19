import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';
import { CategoriesComponent } from './categories/categories.component';
import { CategoryDetailComponent } from './category-detail/category-detail.component';
import { DataReferenceComponent } from './data-reference/data-reference.component';
import { HomePage } from './home/home.page';

const routes: Routes = [
  {
    path: '',
    component: HomePage,
  },
  {
    path: 'categorias',
    component: CategoriesComponent,
  },
  {
    path: 'categorias/:id',
    component: CategoryDetailComponent,
  },
  {
    path: 'dados',
    component: DataReferenceComponent,
  },
  {
    path: 'home',
    component: HomePage,
  },
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules }),
  ],
  exports: [RouterModule],
})
export class AppRoutingModule {}
