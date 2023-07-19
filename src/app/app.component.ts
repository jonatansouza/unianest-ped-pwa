import { Component, OnInit, isDevMode } from '@angular/core';
import { SwUpdate, VersionReadyEvent } from '@angular/service-worker';
import { AlertController } from '@ionic/angular';
import { filter, map } from 'rxjs';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
})
export class AppComponent implements OnInit {
  constructor(private swUpdate: SwUpdate, private alertCtrl: AlertController) {
    if (!isDevMode()) this.swUpdate.checkForUpdate();
  }
  async ngOnInit() {
    console.log(`IsDevMode: ${isDevMode()}`);

    if (this.swUpdate.isEnabled) {
      const sub = this.swUpdate.versionUpdates
        .pipe(
          filter(
            (evt): evt is VersionReadyEvent => evt.type === 'VERSION_READY'
          ),
          map((evt) => ({
            type: 'UPDATE_AVAILABLE',
            current: evt.currentVersion,
            available: evt.latestVersion,
          }))
        )
        .subscribe((evt) => {
          this.showUpdateAlert();
        });

      // Force the check for an update
      this.swUpdate.checkForUpdate();
    }
  }

  async showUpdateAlert() {
    const alert = await this.alertCtrl.create({
      message: 'Uma nova versão disponível, Gostaria de atualizar?',
      buttons: [
        {
          text: 'Cancelar',
          role: 'cancel',
        },
        {
          text: 'Atualizar',
          handler: () => {
            window.location.reload();
          },
        },
      ],
    });
    await alert.present();
  }
}
