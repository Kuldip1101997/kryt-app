import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { NavController } from '@ionic/angular';
import { CommonService } from 'src/app/common.service';
import { ServiceService } from 'src/app/service.service';

@Component({
  standalone: false,
  selector: 'app-notificaitons',
  templateUrl: './notificaitons.page.html',
  styleUrls: ['./notificaitons.page.scss'],
})
export class NotificaitonsPage implements OnInit {

  constructor(
    private navCtrl: NavController,
    private common: CommonService,
    private service: ServiceService,
    private route: ActivatedRoute
  ) { }

  ngOnInit() {
  }

  goBack() {
    this.navCtrl.back();
  }

}
