import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';
import { CategoriesComponent } from './categories/categories.component';
import { CategoryDetailRouterComponent } from './category-detail-router/category-detail-router.component';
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
    component: CategoryDetailRouterComponent,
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
