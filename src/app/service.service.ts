import { Injectable } from '@angular/core';
// import { CommonService } from '../common.service';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { environment } from 'src/environments/environment.prod';
import { CommonService } from './common.service';

@Injectable({
  providedIn: 'root'
})
export class ServiceService {

  constructor(
    private common: CommonService,
    private http: HttpClient,
  ) { }

  login(data: any) {
    const url = `${environment.url}login`;
    return this.http.post(url, data);
  }

  signUp(data: any) {
    const url = `${environment.url}signUp`;
    return this.http.post(url, data);
  }

  // sendOTPForSignUp(data: any) {
  //   const url = `${environment.url}sendOTPForSignUp`;
  //   return this.http.post(url, data);
  // }

  sendOTP(data: any) {
    const url = `${environment.url}sendOTP`;
    return this.http.post(url, data);
  }

  verifyOtp(data: any) {
    const url = `${environment.url}verifyOTP`;
    return this.http.post(url, data);
  }

  changePassword(data: any) {
    const url = `${environment.url}changePassword`;
    return this.http.post(url, data);
  }

  getsetting() {
    const url = `getsetting`;
    return this.common.get(url,);
  }

  getProduct(categoryType: any) {
    const url = `getProduct?type=${categoryType}`;
    return this.common.get(url,);
  }

  getCategory(categoryType: any) {
    const url = `getCategory?type=${categoryType}`;
    return this.common.get(url);
  }

  getProfile() {
    const url = `getProfile`;
    return this.common.get(url,);
  }

  createProductRquest(data: any) {
    const url = `createProductRquest`;
    return this.common.post(url, data);
  }

  getProductRequestbyUser() {
    const url = `getProductRequestbyUser`;
    return this.common.get(url,);
  }

  getProductRequest(id: any) {
    const url = `getProductRequest/${id}`;
    return this.common.get(url);
  }

  getProductByslug(id: any, userId: any) {
    let data = new HttpParams()
    if(userId){
      data= data.append('user',userId)
    }
    const url = `getProductByslug/${id}`;
    return this.common.get(url,data);
  }

  getProductByCatrgoryId(data: any) {
    const url = `getProductBycategoryId`;
    return this.common.get(url, data);
  }

  updateProfile(data: any) {
    const url = `updateProfile`;
    return this.common.post(url, data);
  }

  fileupload(data: any) {
    const url = `user/fileupload`;
    return this.common.post(url, data);
  }

  getInTouch(data: any) {
    const url = `${environment.url}getInTouch `;
    return this.http.post(url, data);
  }

  productsearch(text: any, type: any) {
    const url = `productsearch?key=${text}&type=${type}`;
    return this.common.get(url,);
  }

  createReview(data: any) {
    const url = `giverate`;
    return this.common.post(url, data);
  }

  createSupport(data: any) {
    const url = `create-support`;
    return this.common.post(url, data);
  }

  createConnection(data: any) {
    const url = `createConnection`;
    return this.common.post(url, data);
  }

  getProductBycategoryId(data: any) {
    const url = `getProductBycategoryId`;
    return this.common.get(url, data);
  }

  // sendOTP(data: any) {
  //   const url = `${environment.url}sendOTP`;
  //   return this.http.post(url, data);
  // }

  // fileupload(data: any) {
  //   const url = `user/fileupload`;
  //   return this.common.post(url, data);
  // }

  // getProfile() {
  //   const url = `getProfile`;
  //   return this.common.get(url,);
  // }

  // updateProfile(data: any) {
  //   const url = `updateProfile`;
  //   return this.common.post(url, data);
  // }



  // createInstitutes(data: any) {
  //   const url = `${environment.url}createInstitutes`;
  //   return this.http.post(url, data);
  // }

  // getInstitutes() {
  //   const url = `getInstitute`;
  //   return this.common.get(url);
  // }

  // getInstituteById(id: any) {
  //   const url = `getInstituteById/${id}`;
  //   return this.common.get(url);
  // }

  // changePassword(data: any) {
  //   const url = `${environment.url}changePassword`;
  //   return this.http.post(url, data);
  // }

  // profileChangePassword(data: any) {
  //   const url = `profile/changePassword`;
  //   return this.common.post(url, data);
  // }

  // getProduct() {
  //   let userDetail: any = localStorage.getItem('userDetail')
  //   if (userDetail) {
  //     userDetail = JSON.parse(userDetail)
  //   }
  //   let pinCode = localStorage.getItem('pinCode')
  //   const url = `getProduct?pincode=${userDetail?.pincode || pinCode}`;
  //   return this.common.get(url,);
  // }

  // getCategoryBySearch(key: any) {
  //   let userDetail: any = localStorage.getItem('userDetail')
  //   if (userDetail) {
  //     userDetail = JSON.parse(userDetail)
  //   }
  //   let pinCode = localStorage.getItem('pinCode')
  //   const url = `getCategoryBySearch?pincode=${userDetail?.pincode || pinCode}&key=${key}`;
  //   return this.common.get(url);
  // }

  // getsetting() {
  //   const url = `getsetting`;
  //   return this.common.get(url,);
  // }

  // getPopularCategory() {
  //   const url = `getPopularCategory`;
  //   return this.common.get(url,);
  // }

  // getProductByCatrgoryId(data: any) {
  //   const url = `getProductBycategoryId`;
  //   return this.common.get(url, data);
  // }



  // updateProfile(data: any) {
  //   const url = `updateProfile`;
  //   return this.common.post(url, data);
  // }

  // getProfile() {
  //   const url = `getProfile`;
  //   return this.common.get(url,);
  // }

  // fileupload(data: any) {
  //   const url = 'user/fileupload';
  //   return this.common.post(url, data);
  // }

  // createProductRquest(data: any) {
  //   const url = `createProductRquest`;
  //   return this.common.post(url, data);
  // }

  // getProductRequestbyUser() {
  //   const url = `getProductRequestbyUser`;
  //   return this.common.get(url,);
  // }

  // productsearch(text: any) {
  //   const url = `productsearch?key=${text}`;
  //   return this.common.get(url,);
  // }

  // getProductRequest(id: any) {
  //   const url = `getProductRequest/${id}`;
  //   return this.common.get(url);
  // }

  // sendOTPForSignUp(data: any) {
  //   const url = `${environment.url}sendOTPForSignUp`;
  //   return this.http.post(url, data);
  // }
}
