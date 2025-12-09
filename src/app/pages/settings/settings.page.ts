import { Component, OnInit } from '@angular/core';
import { NavController } from '@ionic/angular';
import { CommonService } from 'src/app/common.service';
import { ServiceService } from 'src/app/service.service';
import { TranslateService } from '@ngx-translate/core';
import { StatusBar, Style } from '@capacitor/status-bar';

@Component({
  standalone: false,
  selector: 'app-settings',
  templateUrl: './settings.page.html',
  styleUrls: ['./settings.page.scss'],
})
export class SettingsPage implements OnInit {
  userDetail: any
  openalert = false;
  alertButtons = [
    {
      text: 'No',
      cssClass: 'alert-button-cancel',
      handler: () => { this.openalert = false }

    },
    {
      text: 'Yes',
      cssClass: 'alert-button-confirm',
      handler: () => { this.SignOut() }
    },
  ];
  langSelected: any
  constructor(
    private navCtrl: NavController,
    private common: CommonService,
    private service: ServiceService,
    private translate: TranslateService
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
    console.log(userDetail)
    const lng = localStorage.getItem('transLang');
    this.langSelected = lng || 'en'
  }

  profilePage() {
    if (this.userDetail) {
      this.navCtrl.navigateForward(['/profile'])
    } else {
      this.common.presentToaster('Login detalis required')
      this.navCtrl.navigateForward(['/sign-in']);
    }
  }

  ordersPage() {
    if (this.userDetail) {
      this.navCtrl.navigateForward(['/orders'])
    } else {
      this.common.presentToaster('Login detalis required')
      this.navCtrl.navigateForward(['/sign-in']);
    }
  }

  notificaitonsPage() {
    this.navCtrl.navigateForward(['/notificaitons'])
  }

  helpAndSupportPage() {
    this.navCtrl.navigateForward(['/help-and-support'])
  }

  aboutAppPage() {
    this.navCtrl.navigateForward(['/about-app'])
  }

  inboxPage() {
    this.navCtrl.navigateForward(['/inbox'])
  }

  supportPage() {
    this.chat()
    // this.navCtrl.navigateForward(['/support'])
  }

  handleChange(lang: any) {
    // console.log(e.target.value)
    this.langSelected = lang
    // console.log(this.langSelected)
    this.translate.use(lang);
    console.log(lang)
    localStorage.setItem('transLang', lang);
  }

  logOut() {
    this.openalert = true
  }

  chat() {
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

  SignOut() {
    // localStorage.clear();
    localStorage.removeItem('token')
    localStorage.removeItem('userDetail')
    this.navCtrl.navigateRoot(['/sign-in']);
  }

}
