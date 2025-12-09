import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { NavController } from '@ionic/angular';
import { ICreateOrderRequest, IPayPalConfig } from 'ngx-paypal';
import { CommonService } from 'src/app/common.service';
import { EventService } from 'src/app/event.service';
import { ServiceService } from 'src/app/service.service';
import { contryCode } from 'src/app/contryCode';
import { StatusBar, Style } from '@capacitor/status-bar';

@Component({
  standalone: false,
  selector: 'app-cart',
  templateUrl: './cart.page.html',
  styleUrls: ['./cart.page.scss'],
})
export class CartPage implements OnInit {
  cartData: any = [];
  productData: any = [];
  cartTotal: any = 0;
  cartItem: any = 0;
  isAlertOpen = false;
  shippingAddressModel: any = {
    firstName: "",
    address: "",
    pinCode: "",
    phoneNumber: "",
    city: "",
    contry: "",
  }
  submitted: any = false;
  userDetail: any;
  pinCode: any;
  deliveryCharge: any;
  mainTotal: any;
  isAlertOpen2 = false;
  categoryType: any = 'Products';
  currency: any;
  showPayment = false;
  public payPalConfig: IPayPalConfig | any;
  client_id =
    'ASH5hC7LkddRNU9_YxZVCYBAPWsnLjOtNSwj2Ig1yUcbHpjU3G386YFyK9acZv7tgFeznpyZeiHkxD8q';
  allContryCode: any = [];
  selectedContry: any = {};
  config: any = {
    // displayFn: (item: any) => { return item.hello.world; }, //to support flexible text displaying for each item
    displayKey: "name", //if objects array passed which key to be displayed defaults to description
    search: true, //true/false for the search functionlity defaults to false,
    height: '200px', //height of the list so that if there are more no of items it can show a scroll defaults to auto. With auto height scroll will never appear
    placeholder: 'Select Country', // text to be displayed when no item is selected defaults to Select,
    customComparator: () => { },// a custom function using which user wants to sort the items. default is undefined and Array.sort() will be used in that case,
    limitTo: 0, // number thats limits the no of options displayed in the UI (if zero, options will not be limited)
    moreText: 'more', // text to be displayed whenmore than one items are selected like Option 1 + 5 more
    noResultsFound: 'No results found!', // text to be displayed when no items are found while searching
    searchPlaceholder: 'Search', // label thats displayed in search input,
    searchOnKey: 'name', // key on which search should be performed this will be selective search. if undefined this will be extensive search on all keys
    clearOnSelection: false,// clears search criteria when an option is selected if set to true, default is false
    inputDirection: 'ltr', // the direction of the search input can be rtl or ltr(default)
    // selectAllLabel: 'Select all', // label that is displayed in multiple selection for select all
    enableSelectAll: false, // enable select all option to select all available items, default is false
  }
  constructor(
    private navCtrl: NavController,
    private common: CommonService,
    private service: ServiceService,
    private ref: ChangeDetectorRef,
    private events: EventService,
    private route: Router,
  ) {
    this.events.subscribe(this.route.url, (e: any) => {
      console.log(e)

      this.ref.detectChanges()
      this.getProduct();

      const addCartDetail = localStorage.getItem('addCartDetail')
      if (addCartDetail) {
        this.cartData = JSON.parse(addCartDetail)
        this.chackQty()
      }

      const userDetail = localStorage.getItem('userDetail')
      if (userDetail) {
        this.userDetail = JSON.parse(userDetail)
      }

      this.currency = this.common.currency

      console.log(contryCode);
      this.allContryCode = contryCode;
      console.log(this.allContryCode);
    })
  }

  ngOnInit() {
    // this.getProfile()
  }
  async statusBar() {
    await StatusBar.setStyle({ style: Style.Dark });
  }

  ionViewWillEnter() {
    this.statusBar()

    this.ref.detectChanges()
    this.getProduct();

    const addCartDetail = localStorage.getItem('addCartDetail')
    if (addCartDetail) {
      this.cartData = JSON.parse(addCartDetail)
      this.chackQty()
    }

    const userDetail = localStorage.getItem('userDetail')
    if (userDetail) {
      this.userDetail = JSON.parse(userDetail)
    }

    this.currency = this.common.currency

    console.log(contryCode);
    this.allContryCode = contryCode;
    console.log(this.allContryCode);
  }

  selectionChanged(e: any) {
    console.log(e)
    this.selectedContry = e.value
    this.shippingAddressModel.contry = e.value
  }


  shippingAddressForms() {
    this.isAlertOpen = false;
    this.showPayment = false
  }

  initConfig() {
    this.payPalConfig = {
      currency: 'EUR',
      clientId: this.client_id, // Replace with your PayPal client ID
      createOrderOnClient: (data: any) => <ICreateOrderRequest>{
        intent: 'CAPTURE',
        payer: {
          name: {
            given_name: this.shippingAddressModel.firstName,
            surname: this.shippingAddressModel.firstName,
          },
          email_address: this.userDetail?.email,
          phone: {
            phone_type: "MOBILE",
            phone_number: {
              national_number: this.shippingAddressModel.phoneNumber,
            }
          },
          // address: {
          //   address_line_1: this.shippingAddressModel.address,
          //   address_line_2: this.shippingAddressModel.address,
          //   admin_area_1: this.shippingAddressModel.city,
          //   admin_area_2: this.shippingAddressModel.city,
          //   postal_code: this.shippingAddressModel.pinCode,
          //   country_code: this.shippingAddressModel.country,
          // }
        },
        purchase_units: [{
          amount: {
            currency_code: 'EUR',
            value: this.mainTotal,
            breakdown: {
              item_total: {
                currency_code: 'EUR',
                value: this.cartTotal
              }
            }
          },
          shipping: {
            address: {
              address_line_1: this.shippingAddressModel.address,
              address_line_2: this.shippingAddressModel.address,
              admin_area_1: this.shippingAddressModel.city,
              admin_area_2: this.shippingAddressModel.city,
              postal_code: this.shippingAddressModel.pinCode,
              country_code: this.shippingAddressModel?.contry?.code,
            }
          },
          // items: [{
          //   name: 'T-Shirt',
          //   quantity: '1',
          //   unit_amount: {
          //     currency_code: 'EUR',
          //     value: '9.99',
          //   },
          // }]
        }]
      },
      advanced: {
        commit: 'true',
      },
      style: {
        label: 'paypal',
        layout: 'vertical',
      },
      onApprove: (data: any, actions: any) => {
        console.log('Transaction Approved:', data);
        actions.order.get().then((details: any) => {
          this.createOrder()
          console.log('Full Order Details:', details);
        });
      },
      onClientAuthorization: (data: any) => {
        console.log('Transaction Completed:', data);
      },
      onCancel: (data: any, actions: any) => {
        console.log('Transaction Cancelled:', data);
      },
      onError: (err: any) => {
        console.log('Transaction Error:', err);
      },
    };
  }


  browseProducts() {
    this.navCtrl.navigateForward(['/tabs/home'])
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

  placeOrder() {
    if (this.userDetail) {
      this.getProfile()
      this.isAlertOpen = true
    } else {
      this.common.presentToaster('Login detalis required')
      this.navCtrl.navigateForward(['/sign-in'])
    }
  }

  getProfile() {
    this.common.showLoading();
    this.service.getProfile().subscribe(
      (res: any) => {
        this.common.hideLoading();
        console.log(res);
        this.shippingAddressModel = {
          firstName: res?.data?.shiping_address?.firstName,
          address: res?.data?.shiping_address?.address,
          pinCode: res?.data?.shiping_address?.pinCode,
          phoneNumber: res?.data?.shiping_address?.phoneNumber,
          city: res?.data?.shiping_address?.city,
          contry: res?.data?.shiping_address?.country,
        }
        console.log(res?.data?.shiping_address?.country?.name)
        this.selectedContry = res?.data?.shiping_address?.country?.name
      },
      (err) => {
        this.common.hideLoading();
        console.log(err);
        this.common.presentToaster(err?.error?.message);
      }
    );
  }

  deleteItem(i: any) {
    if (i !== -1) {
      this.cartData.splice(i, 1);
    }
    this.chackQty()
    localStorage.setItem('addCartDetail', JSON.stringify(this.cartData))
  }

  removeItem(item: any) {
    if (item.qty > 1) {
      item.qty = item.qty - 1
      item.total = item.qty * item.price
    }
    this.chackQty()
    localStorage.setItem('addCartDetail', JSON.stringify(this.cartData))
  }

  addItem(item: any) {
    item.qty = item.qty + 1
    item.total = item.qty * item.price
    this.chackQty()
    localStorage.setItem('addCartDetail', JSON.stringify(this.cartData))
  }

  getProduct() {
    this.common.showLoading();
    this.service.getProduct(this.common.webType).subscribe(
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

  emptyCart() {
    this.cartData = []
    localStorage.removeItem('addCartDetail')
    this.isAlertOpen2 = false
  }

  emptyCartPopup() {
    if (this.cartData?.length) {
      this.isAlertOpen2 = true
    } else if (this.cartData?.length === 0) {
      this.common.presentToaster('Cart required')
      return
    }
  }

  createOrder() {
    let datas: any = []
    this.cartData.forEach((element: any) => {
      datas.push({
        product: element?._id,
        image: element.varients[0]?.image[0],
        total: element.total,
        price: element.price,
        qty: element.qty,
        seller_id: element.userid,
        color: element.color,
        size: element.size,
      })
    });
    const data: any = {
      productDetail: datas,
      shiping_address: this.shippingAddressModel,
    }

    console.log(this.cartData)
    // return
    this.common.showLoading();
    this.service.createProductRquest(data).subscribe(
      (res: any) => {
        this.common.hideLoading();
        console.log(res);
        this.isAlertOpen = false;
        this.cartData = []
        localStorage.removeItem('addCartDetail')
        setTimeout(() => {
          this.navCtrl.navigateForward(['/orders'])
        }, 500);

        // this.common.presentToaster(res?.data?.message)
      },
      (err) => {
        this.common.hideLoading();
        console.log(err);
        this.common.presentToaster(err?.error?.message);
      }
    );
  }

  createProductRquest(shippingAddressForm: any) {
    if (shippingAddressForm.form.invalid) {
      this.submitted = true
      return
    }
    console.log(this.shippingAddressModel)
    console.log(this.shippingAddressModel.contry === '' || typeof this.shippingAddressModel.contry === 'undefined')
    if (this.shippingAddressModel.contry.name === '' || typeof this.shippingAddressModel.contry.name === 'undefined') {
      this.common.presentToaster('Country is required.')
      return
    }
    this.initConfig();
    this.showPayment = true
  }

}
