import { Component, OnInit } from '@angular/core';
import { SwUpdate } from '@angular/service-worker';
import { AlertController } from '@ionic/angular';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
})
export class AppComponent implements OnInit {
  constructor(private swUpdate: SwUpdate, private alertCtrl: AlertController) {}
  async ngOnInit() {
    if (this.swUpdate.isEnabled) {
      this.swUpdate.versionUpdates.subscribe(async (event) => {
        const alert = await this.showUpdateAlert();
        await alert.present();
      });

      // Force the check for an update
      this.swUpdate.checkForUpdate();
    }
  }

  async showUpdateAlert() {
    const alert = await this.alertCtrl.create({
      header: 'Uma nova versão disponível',
      message: 'Gostaria de atualizar?',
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

    return alert;
  }
}
