import { Component, OnInit } from '@angular/core';
import { StatusBar, Style } from '@capacitor/status-bar';
import { NavController } from '@ionic/angular';
import { CommonService } from 'src/app/common.service';
import { ServiceService } from 'src/app/service.service';
import { socket } from 'src/app/utils';

@Component({
  standalone: false,
  selector: 'app-inbox',
  templateUrl: './inbox.page.html',
  styleUrls: ['./inbox.page.scss'],
})
export class InboxPage implements OnInit {
  userDetail: any = {}
  userList: any = []
  constructor(
    private navCtrl: NavController,
    private common: CommonService,
    private service: ServiceService,
  ) {
    this.statusBar()
    socket.on('userlist', (data) => {
      // socket.emit('joinadmin', ``);
      console.log('hguguug', data);
      this.userList = data
    });

  }

  ngOnInit() {
    const userDetail = localStorage.getItem('userDetail')
    if (userDetail) {
      this.userDetail = JSON.parse(userDetail)
      console.log('hguguug')
      socket.emit('chatuser', { type: 'sellersupport', id: this.userDetail._id });
      socket.emit('join', this.userDetail._id)
      setTimeout(() => {
        socket.on('connect', () => {
          console.log('hguguug', socket.id);
          socket.emit('chatuser', { type: 'sellersupport', id: this.userDetail._id });
          socket.emit('join', this.userDetail._id)
        });
      }, 500);
    }
  }

  ionViewWillEnter() {

  }

  onChat(item: any) {
    this.navCtrl.navigateForward('/support', { queryParams: { conn_id: item.conn_id } })
  }

  goBack() {
    this.navCtrl.back();
  }

  async statusBar() {
    await StatusBar.setStyle({ style: Style.Dark });
  }
}
