import { Component, Input, OnInit } from '@angular/core';
import { NavController } from '@ionic/angular';
import { CommonService } from 'src/app/common.service';
import { EventService } from 'src/app/event.service';
import { ServiceService } from 'src/app/service.service';

@Component({
  standalone: false,
  selector: 'app-product-cards',
  templateUrl: './product-cards.page.html',
  styleUrls: ['./product-cards.page.scss'],
})
export class ProductCardsPage implements OnInit {
  @Input() item: any
  off: any = 0
  cartData: any = [];
  webType: any;
  currency: any
  constructor(
    private navCtrl: NavController,
    private common: CommonService,
    private service: ServiceService,
    private events: EventService,
  ) {
    this.webType = localStorage.getItem('webType')
    console.log(this.webType)

    this.currency = this.common.currency
  }

  ngOnInit() {
  }

  ionViewWillEnter() {
    console.log(this.item)
    if (this.item?.offer) {
      this.off = Math.round(((this.item?.price * 100) / this.item?.offer) - 100).toFixed(2)
    }
    console.log(((this.item?.price * 100) / this.item?.offer) - 100)
  }

  // productDetailsPage(id: any) {
  //   this.navCtrl.navigateForward(['/tabs/product-details'], {
  //     queryParams: { pro_id: id },
  //   });
  // }

  productDetailsPage(id: any) {
    if (this.webType === 'Products') {
      this.navCtrl.navigateForward(['/tabs/product-details'], {
        queryParams: { pro_id: id },
      });
    } else if (this.webType === 'Business') {
      this.navCtrl.navigateForward(['/tabs/product-details-business'], {
        queryParams: { pro_id: id },
      });
    }
  }

  addCart() {
    const cartDetalis = localStorage.getItem("addCartDetail");
    if (cartDetalis) {
      this.cartData = JSON.parse(cartDetalis)
    }
    const d = this.cartData
    const c = this.cartData.find((f: any) => f._id === this.item?._id)
    if (!c) {
      console.log(d)
      this.item.qty = 1
      this.item.total = this.item.price
      d.push(this.item)
      // setCartData(d)
      localStorage.setItem("addCartDetail", JSON.stringify(d));

      this.events.publish('/tabs/cart', '')
    }
    this.navCtrl.navigateForward(['/tabs/cart']);
  }

}
