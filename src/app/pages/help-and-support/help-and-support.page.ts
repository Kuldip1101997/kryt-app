import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { StatusBar, Style } from '@capacitor/status-bar';
import { NavController } from '@ionic/angular';
import { CommonService } from 'src/app/common.service';
import { ServiceService } from 'src/app/service.service';

@Component({
  standalone: false,
  selector: 'app-help-and-support',
  templateUrl: './help-and-support.page.html',
  styleUrls: ['./help-and-support.page.scss'],
})
export class HelpAndSupportPage implements OnInit {
  supportModel: any = {
    first_name: "",
    phone: "",
    email: "",
    description: "",
  }
  submitted: any = false;
  userDetail: any
  constructor(
    private navCtrl: NavController,
    private common: CommonService,
    private service: ServiceService,
    private route: ActivatedRoute
  ) { }

  ngOnInit() {
  }

  async statusBar() {
    await StatusBar.setStyle({ style: Style.Light });
  }

  ionViewWillEnter() {
    this.statusBar()
    const userDetail = localStorage.getItem('userDetail')
    if (userDetail) {
      this.userDetail = JSON.parse(userDetail)
    }
  }

  liveChat() {
    this.common.showLoading();
    const data = {
      conn_id: 'support' + this.userDetail._id,
      user: '672f89c9e6e38ad51c93a572',
      customer: this.userDetail._id,
      type: 'adminsupport',
      to: 'user'
    }
    this.service.createConnection(data).subscribe(
      (res: any) => {
        this.common.hideLoading();
        // this.navCtrl.navigateForward('/inbox')
        this.navCtrl.navigateForward('/support', { queryParams: { conn_id: res.data.Chatconnection.conn_id } })
      },
      (err) => {
        this.common.hideLoading();
        console.log(err);
        this.common.presentToaster(err?.error?.message);
      }
    );
  }

  goBack() {
    this.navCtrl.back();
  }

  submit(supportForm: any) {
    if (supportForm.form.invalid) {
      this.submitted = true
      return
    }

    this.common.showLoading();
    this.service.getInTouch(this.supportModel).subscribe(
      (res: any) => {
        this.common.hideLoading();
        console.log(res);
        if (res.status) {
          this.submitted = false
          this.common.presentToaster('Sumbited successful')
          this.navCtrl.navigateRoot(['/tabs/settings'])
          this.supportModel = {
            first_name: "",
            phone: "",
            email: "",
            description: "",
          }
        }
      },
      (err) => {
        this.common.hideLoading();
        console.log(err);
        this.common.presentToaster(err?.error?.message);
      }
    );
  }
}
