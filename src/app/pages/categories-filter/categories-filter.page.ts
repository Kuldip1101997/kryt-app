import { HttpParams } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { StatusBar, Style } from '@capacitor/status-bar';
import { InfiniteScrollCustomEvent, NavController } from '@ionic/angular';
import { CommonService } from 'src/app/common.service';
import { EventService } from 'src/app/event.service';
import { ServiceService } from 'src/app/service.service';

@Component({
  standalone: false,
  selector: 'app-categories-filter',
  templateUrl: './categories-filter.page.html',
  styleUrls: ['./categories-filter.page.scss'],
})
export class CategoriesFilterPage implements OnInit {
  userDetail: any;
  productData: any = [];
  serchData: any = '';
  isAlertOpen = false;
  openSortBy = false;
  openCategories = true;
  categoryData: any = [];
  sortData: any;
  categoryList: any;
  limit = 6;
  categoryId: any;
  categoryName: any;
  selcteledcategoryName: any;
  page = 1;
  currentData: any = [];
  All: any
  constructor(
    private navCtrl: NavController,
    private common: CommonService,
    private service: ServiceService,
    private events: EventService,
    private route: Router,
    private rout: ActivatedRoute,
  ) {
    this.events.subscribe(this.route.url, (e: any) => {
      // this.getProduct();
      this.getCategory()

      const userDetail = localStorage.getItem('userDetail')
      if (userDetail) {
        this.userDetail = JSON.parse(userDetail)
      }
      console.log(userDetail)
    })

    this.rout.queryParams.subscribe((params: any) => {
      console.log(params)
      this.categoryId = params.cat_id;
      this.categoryName = params.cat_name;
      this.getProductBycategoryId('', 1)
    });

  }

  sortByData = [
    {
      name: 'Featured',
      value: 'featured'
    },
    {
      name: 'Best selling',
      value: 'is_top'
    },
    {
      name: 'Alphabetically, A-Z',
      value: 'a_z'
    },
    {
      name: 'Alphabetically, Z-A',
      value: 'z_a'
    },
    {
      name: 'Price, low to high',
      value: 'low'
    },
    {
      name: 'Price, high to low',
      value: 'high'
    },
    {
      name: 'Date, old to new',
      value: 'old'
    },
    {
      name: 'Date, new to old',
      value: 'new'
    },
  ]

  ngOnInit() {
  }

  async statusBar() {
    await StatusBar.setStyle({ style: Style.Light });
  }

  ionViewWillEnter() {
    // this.getProduct();
    this.statusBar();
    this.getCategory()
    const userDetail = localStorage.getItem('userDetail')
    if (userDetail) {
      this.userDetail = JSON.parse(userDetail)
    }
    console.log(userDetail)
  }

  allCategory(e: any, name: any) {
    console.log(e)
    this.categoryId = e
  }

  onIonInfinite(event: InfiniteScrollCustomEvent) {
    if (this.currentData.length === this.limit) {
      this.page = this.page + 1
      this.getProductBycategoryId(event, this.page)
    } else {
      event.target.complete();
    }

    // setTimeout(() => {
    //   event.target.complete();
    // }, 500);
  }

  upAndDown(e: any) {
    console.log(e)
    if (e === 'down') {
      this.openSortBy = true
    } else {
      this.openSortBy = false
    }
  }

  upAndDowns(e: any) {
    console.log(e)
    if (e === 'down') {
      this.openCategories = true
    } else {
      this.openCategories = false
    }
  }

  multipleId(name: any) {
    console.log(name)
    this.sortData = name
    console.log(this.sortData)
  }

  category(slug: any, name: any) {
    this.categoryId = slug;
    this.selcteledcategoryName = name
  }

  goBack() {
    this.navCtrl.back();
  }

  profilePage() {
    if (this.userDetail) {
      this.navCtrl.navigateForward(['/profile']);
    } else {
      this.common.presentToaster('Login detalis required')
      this.navCtrl.navigateForward(['/sign-in']);
    }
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

  productsearch(e: any) {
    // this.common.showLoading();
    this.service.productsearch(e, this.common.webType).subscribe(
      (res: any) => {
        // this.common.hideLoading();
        console.log(res);
        this.productData = res.data;
        // this.common.presentToaster(res?.message)
      },
      (err) => {
        // this.common.hideLoading();
        console.log(err);
        this.common.presentToaster(err?.error?.message);
      }
    );
  }

  getCategory() {
    this.common.showLoading();
    this.service.getCategory(this.common.webType).subscribe(
      (res: any) => {
        this.common.hideLoading();
        console.log(res);
        this.categoryData = res.data;
        // this.common.presentToaster(res?.message)
      },
      (err) => {
        this.common.hideLoading();
        console.log(err);
        this.common.presentToaster(err?.error?.message);
      }
    );
  }

  getProductBycategoryId(event: any, page: any, key?: any) {
    this.isAlertOpen = false;
    let data = new HttpParams()
    data = data.append('category', this.categoryId)
    data = data.append('type', this.common.webType)
    if (this.sortData) {
      data = data.append('sort_by', this.sortData)
    }
    data = data.append('limit', this.limit)
    data = data.append('page', page)
    if (key) {
      data = data.append('key', key)
    }
    if (!event && !key) {

      this.common.showLoading();
    }
    if (page === 1) {
      this.productData = []
    }
    this.service.getProductBycategoryId(data).subscribe(
      (res: any) => {
        this.common.hideLoading();
        console.log(res);
        // this.productData = res.data;
        if (this.selcteledcategoryName) {
          this.categoryName = this.selcteledcategoryName

        }
        this.currentData = res.data;
        this.productData = this.productData.concat(this.currentData)
        if (event) {
          event.target.complete();
        }

        // this.common.presentToaster(res?.message)
      },
      (err) => {
        this.common.hideLoading();
        console.log(err);
        this.common.presentToaster(err?.error?.message);
      }
    );
  }
}
