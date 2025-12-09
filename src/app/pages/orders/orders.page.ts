import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { StatusBar, Style } from '@capacitor/status-bar';
import { NavController } from '@ionic/angular';
import { CommonService } from 'src/app/common.service';
import { EventService } from 'src/app/event.service';
import { ServiceService } from 'src/app/service.service';

@Component({
  standalone: false,
  selector: 'app-orders',
  templateUrl: './orders.page.html',
  styleUrls: ['./orders.page.scss'],
})
export class OrdersPage implements OnInit {
  ordersData: any = [];
  isAlertOpen = false;
  reviewsBtn: any = 'Product';
  reting: any = 0
  reviewsModel: any = {
    reviews: 0,
    description: '',
  }
  submitted: any = false;
  selectedOrder: any = {};
  currency: any;
  webType: any;
  constructor(
    private navCtrl: NavController,
    private common: CommonService,
    private service: ServiceService,
    // private route: ActivatedRoute,
    private events: EventService,
    private route: Router,
  ) {
    this.events.subscribe(this.route.url, (e: any) => {
      this.getProductRequestbyUser();
      this.currency = this.common.currency;
      this.webType = this.common.webType;
    })
  }

  ngOnInit() {
  }


  async statusBar() {
    await StatusBar.setStyle({ style: Style.Dark });
  }
  ionViewWillEnter() {
    this.statusBar()
    this.getProductRequestbyUser();
    this.currency = this.common.currency
    this.webType = this.common.webType;
  }

  onRatingChange(e: any) {
    console.log(e)
    this.reting = e.rating
  }

  productReviewsButton(type: any) {
    console.log(type)
    this.reviewsBtn = type
  }

  getProductRequestbyUser() {
    this.common.showLoading();
    this.service.getProductRequestbyUser().subscribe(
      (res: any) => {
        this.common.hideLoading();
        console.log(res);
        this.ordersData = res.data;
        console.log(res?.data)
        // this.common.presentToaster(res?.message)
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

  ordersDetails(id: any, product_id: any) {
    this.navCtrl.navigateForward(['/orders-details'], {
      queryParams: { ord_id: id, product_id },
    });
  }

  createReview(reviewsForm: any) {
    if (reviewsForm.form.invalid) {
      this.submitted = true
      return
    }

    if (this.reviewsModel.rating === 0) {
      this.common.presentToaster('Rating is required');
      return
    }

    let data: any = {
      description: this.reviewsModel.description,
      rating: this.reting
    }

    if (this.reviewsBtn === 'Product') {
      data.product = this.selectedOrder.productDetail.product._id
    } else {
      data.seller = this.selectedOrder.productDetail.seller_id
    }

    this.common.showLoading();
    this.service.createReview(data).subscribe(
      (res: any) => {
        this.common.hideLoading();
        console.log(res);
        if (res?.status) {
          this.submitted = false
          this.isAlertOpen = false;
          setTimeout(() => {
            this.common.presentToaster("Rating added successfully")
            this.reviewsModel = {
              description: '',
            }
            this.reting = 0
          }, 1000);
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
