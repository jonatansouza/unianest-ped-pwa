import { NgModule, isDevMode } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { RouteReuseStrategy } from '@angular/router';

import { IonicModule, IonicRouteStrategy } from '@ionic/angular';

import { HashLocationStrategy, LocationStrategy } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ServiceWorkerModule } from '@angular/service-worker';
import { PdfViewerModule } from 'ng2-pdf-viewer';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { CategoriesComponent } from './categories/categories.component';
import { CategoryDetailRouterComponent } from './category-detail-router/category-detail-router.component';
import { CategoryDetailComponent } from './category-detail/category-detail.component';
import { PdfViewerComponent } from './category-detail/pdf-viewer.component';
import { DataReferenceComponent } from './data-reference/data-reference.component';
import { DataShowComponent } from './data-show.component';
import { HomePage } from './home/home.page';
import { RcpChestCompressionComponent } from './rcp-chest-compression/rcp-chest-compression.component';
import { RcpDrugsComponent } from './rcp-drugs/rcp-drugs.component';
import { AwesomeTableComponent } from './shared/awesome-table/awesome-table.component';
import { CardMedicineDosageComponent } from './shared/card-medicine-dosage/card-medicine-dosage.component';
import { UnianestItemGroupComponent } from './shared/unianest-item-group/unianest-item-group.component';

@NgModule({
  declarations: [
    AppComponent,
    HomePage,
    CategoriesComponent,
    CategoryDetailComponent,
    CategoryDetailRouterComponent,
    AwesomeTableComponent,
    DataReferenceComponent,
    UnianestItemGroupComponent,
    DataShowComponent,
    CardMedicineDosageComponent,
    PdfViewerComponent,
    RcpChestCompressionComponent,
    RcpDrugsComponent,
  ],
  imports: [
    BrowserModule,
    PdfViewerModule,
    IonicModule.forRoot(),
    AppRoutingModule,
    FormsModule,
    ReactiveFormsModule,
    ServiceWorkerModule.register('ngsw-worker.js', {
      enabled: !isDevMode(),
      // Register the ServiceWorker as soon as the application is stable
      // or after 30 seconds (whichever comes first).
      registrationStrategy: 'registerWhenStable:30000',
    }),
  ],
  providers: [
    { provide: RouteReuseStrategy, useClass: IonicRouteStrategy },
    { provide: LocationStrategy, useClass: HashLocationStrategy },
  ],
  bootstrap: [AppComponent],
})
export class AppModule {}
