import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { IonicSlides, NavController } from '@ionic/angular';
import { CommonService } from 'src/app/common.service';
import { ServiceService } from 'src/app/service.service';
import { HttpParams } from '@angular/common/http';
import * as moment from 'moment';
import { StatusBar, Style } from '@capacitor/status-bar';

@Component({
  standalone: false,
  selector: 'app-product-details-business',
  templateUrl: './product-details-business.page.html',
  styleUrls: ['./product-details-business.page.scss'],
})
export class ProductDetailsBusinessPage implements OnInit {

  swiperModules = [IonicSlides];
  options: any = {
    pagination: {
      el: '.swiper-pagination',
      type: 'bullets',
      bulletClass: 'swiper-pagination-bullet swiper-pagination-testClass',
    },
  };
  productIdData: any = {};
  sizeData: any = [];
  productId: any;
  categoriesId: any;
  off: any = 0;
  productData: any = [];
  activeButton: any = 'Haif-Day';
  selectedNameValue: any = '0';
  isAlertOpen = false;
  submitted: any = false;
  moment: any = moment
  dateRangeModel: any = {
    start_date: moment(new Date()).format().slice(0, 16),
    end_date: '',
  }
  currentDate: any = moment(new Date()).format().slice(0, 16)
  cartData: any = [];
  cartTotal: any = 0;
  cartItem: any = 0;
  deliveryCharge: any;
  mainTotal: any;
  reviewsBtn: any = 'Product'
  productReviews: any = [];
  userDetail: any;
  reting: any = 0;
  sellerReviews: any = [];
  isreadOnly: any = true;
  currency: any
  constructor(
    private navCtrl: NavController,
    private common: CommonService,
    private service: ServiceService,
    private route: ActivatedRoute,
  ) {
    this.route.queryParams.subscribe((params: any) => {
      console.log(params)
      this.productId = params.pro_id;
      console.log(this.productId)

    });
    this.statusBar()
  }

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
    console.log(this.userDetail?._id)
    this.getProductByslug()
    const addCartDetail = localStorage.getItem('addCartDetail')
    if (addCartDetail) {
      this.cartData = JSON.parse(addCartDetail)
    }
    this.currency = this.common.currency;
  }

  productReviewsButton(type: any) {
    console.log(type)
    this.reviewsBtn = type
  }

  goBack() {
    this.navCtrl.back();
  }

  getProductByslug() {
    this.common.showLoading();
    console.log(this.userDetail?._id)
    this.service.getProductByslug(this.productId, this.userDetail?._id).subscribe(
      (res: any) => {
        this.common.hideLoading();
        console.log(res);
        res.data.rooms = 1
        this.productIdData = res.data;
        this.productReviews = res.data?.reviews;
        this.sellerReviews = res.data?.sellerreviews;
        console.log(this.productIdData?.varients[0].image[0])
        this.selectedNameValue = res.data.attributes[0].value
        this.activeButton = res.data.attributes[0].name
        if (this.productIdData?.offer) {
          this.off = Math.round(((this.productIdData?.price * 100) / this.productIdData?.offer)).toFixed(2)
        }
        if (this.productIdData?.varients.length) {
          this.sizeData = this.productIdData?.varients[0];
          // console.log(this.sizeData)
          // this.selectedSlot = this.productIdData?.varients[0]?.size[0];
        }
        this.categoriesId = res?.data?.category?._id;
        this.getProductByCatrgoryId()
        // this.common.presentToaster(res?.message)
      },
      (err) => {
        this.common.hideLoading();
        console.log(err);
        this.common.presentToaster(err?.error?.message);
      }
    );
  }

  getProductByCatrgoryId() {
    this.common.showLoading();
    let data = new HttpParams()
    data = data.append('catergory', this.categoriesId)
    this.service.getProductByCatrgoryId(data).subscribe(
      (res: any) => {
        this.common.hideLoading();
        console.log(res);
        this.productData = res.data;
        // this.common.presentToaster(res?.message)
      },
      (err) => {
        this.common.hideLoading();
        console.log(err);
        this.common.presentToaster(err?.error?.message);
      }
    );
  }

  haifDayButton(type: any) {
    console.log(type)
    this.activeButton = type?.name;
    console.log(this.activeButton)
    this.selectedNameValue = type?.value;
  }

  sendInquiry(dateRangeForm: any) {
    if (dateRangeForm.form.invalid) {
      this.submitted = true
      return
    }
    console.log(this.dateRangeModel)
    let data: any = {
      product: this.productIdData?._id,
      image: this.productIdData?.varients[0].image[0],
      days: this.activeButton,
      start_date: this.dateRangeModel.start_date,
      total: this.selectedNameValue,
      price: this.selectedNameValue,
      qty: 1,
      seller_id: this.productIdData?.userid,
    }
    if (this.activeButton === 'Long-Term') {
      data.end_date = this.dateRangeModel.end_date
    }
    let newData: any = {
      productDetail: [data],
      total: this.selectedNameValue,
      category_type: this.productIdData.category_type,
      rooms: this.productIdData.rooms
    }
    // if (this.productIdData.rooms) {
    //   newData.rooms = this.productIdData.rooms
    // }
    console.log(newData)
    // return
    this.common.showLoading();
    this.service.createProductRquest(newData).subscribe(
      (res: any) => {
        this.common.hideLoading();
        console.log(res);
        if (res?.status) {
          this.isAlertOpen = false;
          this.submitted = false
          setTimeout(() => {
            this.common.presentToaster(res.data?.message)
            this.navCtrl.navigateForward(['/orders'])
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

  chackQty() {
    this.cartTotal = this.cartData?.reduce(
      (accumulator: any, currentValue: any) => accumulator + Number(currentValue?.total || 0),
      0,
    );

    this.cartItem = this.cartData?.reduce(
      (accumulator: any, currentValue: any) => accumulator + Number(currentValue?.qty || 0),
      0,
    );
    console.log(this.cartItem)
    // this.pinCode = localStorage.getItem('pinCode')
    this.deliveryCharge = this.cartData?.reduce(
      (accumulator: any, currentValue: any) => {
        console.log(currentValue)
        // return
        let ver = currentValue.price_slot.find((f: any) => f._id === this.cartData._id)
        console.log(ver)
        return ver.charge + accumulator || 0
      },
      0,
    );
    this.mainTotal = this.deliveryCharge + this.cartTotal;
    console.log(this.deliveryCharge)
  }

  removeItem() {
    if (this.productIdData.rooms > 1) {
      this.productIdData.rooms = this.productIdData.rooms - 1
      this.productIdData.total = this.selectedNameValue * this.productIdData.rooms
    }
    this.chackQty()
    localStorage.setItem('addCartDetail', JSON.stringify(this.cartData))
  }

  addItem() {
    this.productIdData.rooms = this.productIdData.rooms + 1
    // console.log(this.productIdData.rooms = this.productIdData.rooms + 1)
    this.productIdData.total = this.selectedNameValue * this.productIdData.rooms
    this.chackQty()
    localStorage.setItem('addCartDetail', JSON.stringify(this.cartData))
  }

  onRatingChange(e: any) {
    console.log(e)
    this.reting = e.rating
    e.rating = e.rating
  }

}
