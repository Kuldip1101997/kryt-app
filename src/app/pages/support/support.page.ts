import { Component, OnInit } from '@angular/core';
import { NavController } from '@ionic/angular';
import { CommonService } from 'src/app/common.service';
import { ServiceService } from 'src/app/service.service';
import * as moment from 'moment';
import { socket } from 'src/app/utils';
import { ActivatedRoute } from '@angular/router';
import { StatusBar, Style } from '@capacitor/status-bar';

@Component({
  standalone: false,
  selector: 'app-support',
  templateUrl: './support.page.html',
  styleUrls: ['./support.page.scss'],
})
export class SupportPage implements OnInit {
  textHere: any = '';
  allMessage: any = [];
  moment: any = moment;
  user: any = [];
  supportData: any = [];
  constructor(
    private navCtrl: NavController,
    private common: CommonService,
    private service: ServiceService,
    private route: ActivatedRoute
  ) {
    const user = localStorage.getItem('userDetail')
    if (user) {
      this.user = JSON.parse(user)
    }

    this.route.queryParams.subscribe((params: any) => {
      console.log(params)
      socket.emit('joinRoom', params)

    });

    socket.on('error', (error: any) => {
      console.error('Socket.io Error:', error);
    });

    socket.on('messages', (message: any) => {
      console.log(message)
      this.supportData = message.con
      if (message.getAllChat.length > 0) {
        this.allMessage = message.getAllChat;
      }
    });
    socket.on('updateConnection', (message: any) => {
      // this.getSupport(false);
    });

    socket.on('allmessages', (message: any) => {
      console.log('mymessage==========>', message[0]);
      this.allMessage = message;
    });
  }

  async statusBar() {
    await StatusBar.setStyle({ style: Style.Dark });
  }

  ngOnInit() {
    socket.on('connect', () => {
      socket.emit('join', `${this.user._id}admin`);
      console.log('hguguug', socket.id);
    });
  }

  // ionViewWillEnter() {
  //   this.getSupport(true)
  // }

  ionViewWillLeave() {
    socket.off('join', () => { });
    socket.off('messages');
    socket.off('updateConnection');
    socket.off('allmessages');
    socket.on('disconnect', () => {
      console.log('Disconnected from server');
    });
    this.statusBar()
  }

  goBack() {
    this.navCtrl.back();
  }

  createChat() {
    const payloads = {
      receiver: this.supportData.user._id,
      message: this.textHere,
      sender: this.user._id,
      connection: this.supportData._id,
      conn_id: this.supportData.conn_id,
      type: 'sellersupport',
      to: 'user'
    };
    console.log(payloads);
    socket.emit('createMessage', payloads);
    this.textHere = ''
  };

  getChat() {
    const payloads = {
      support_id: `${this.user._id}admin`,
    };
    socket.emit('getsupportMessages', payloads);
  };

  // getSupport(type: any) {
  //   this.common.showLoading();

  //   const data = {
  //     support_id: `${this.user._id}admin`,
  //     userId: this.user._id,
  //   };

  //   this.service.createSupport(data).subscribe(
  //     (res: any) => {

  //       console.log(res);
  //       this.common.hideLoading();
  //       this.supportData = res.data;

  //       if (type && this.user?._id) {
  //         socket.emit('join', `${this.user?._id}admin`);
  //         console.log('hguguug', socket.id);
  //         this.getChat();
  //       }

  //     },
  //     (error: any) => {
  //       console.log(error);
  //       this.common.hideLoading();
  //       this.common.presentToaster(error?.error?.message);
  //     }
  //   );
  // }
}
