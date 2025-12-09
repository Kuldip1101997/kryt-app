import { Component, OnInit } from '@angular/core';
import { StatusBar, Style } from '@capacitor/status-bar';
import { NavController } from '@ionic/angular';
import { CommonService } from 'src/app/common.service';
import { ServiceService } from 'src/app/service.service';

@Component({
  standalone: false,
  selector: 'app-sign-up',
  templateUrl: './sign-up.page.html',
  styleUrls: ['./sign-up.page.scss'],
})
export class SignUpPage implements OnInit {
  signUpModel: any = {
    fullName: '',
    email: '',
    phoneNumber: '',
    password: '',
    otp: '',
  }
  submitted: any = false;
  otpShow: any = false;
  token: any;
  constructor(
    private navCtrl: NavController,
    private common: CommonService,
    private service: ServiceService,
  ) {
    this.statusBar()
  }

  ngOnInit() {
  }

  signInPage() {
    this.navCtrl.navigateForward(['/sign-in'])
  }

  async statusBar() {
    await StatusBar.setStyle({ style: Style.Light });
  }
  validationForm(signUpForm: any) {
    if (signUpForm.form.invalid) {
      this.submitted = true
      return
    }
    this.signUp()
    // if (this.otpShow) {
    //   this.signUp()
    // } else {
    //   this.sendOTPForSignUp()
    // }
  }

  signUp() {
    console.log(this.signUpModel)
    const data = {
      username: this.signUpModel.fullName,
      email: this.signUpModel.email,
      number: this.signUpModel.phoneNumber,
      password: this.signUpModel.password,
      type: 'USER'
    }
    console.log(data)
    this.common.showLoading();
    this.service.signUp(data).subscribe(
      (res: any) => {
        this.common.hideLoading();
        console.log(res);
        if (res.success) {
          this.submitted = false
          this.common.presentToaster('Congratulations! Your sign-up process was successful.')
          this.navCtrl.navigateRoot(['/sign-in'])
          this.signUpModel = {
            fullName: '',
            email: '',
            phoneNumber: '',
            password: '',
          }
        }
      },
      (err) => {
        this.common.hideLoading();
        console.log(err);
        this.common.presentToaster(err?.error?.message);
      }
    );
  }

  // sendOTPForSignUp() {
  //   console.log(this.signUpModel)
  //   const data = {
  //     phone: this.signUpModel.phoneNumber,
  //     email: this.signUpModel.email,
  //     type: 'signup',
  //   }
  //   this.common.showLoading();
  //   this.service.sendOTPForSignUp(data).subscribe(
  //     (res: any) => {
  //       this.common.hideLoading();
  //       console.log(res);
  //       if (res.success) {
  //         this.otpShow = true
  //         this.submitted = false
  //         this.common.presentToaster(res?.message)
  //         this.token = res.data.token
  //       }
  //     },
  //     (err) => {
  //       this.common.hideLoading();
  //       console.log(err);
  //       this.common.presentToaster(err?.error?.message);
  //     }
  //   );
  // }


  privacyPolicyPage() {
    window.open(
      'https://www.krytonline.com/privacy-policy', '_black'
    );
    // this.navCtrl.navigateForward(['/privacy-policy'])
  }

  termsAndConditionsPage() {
    window.open(
      'https://www.krytonline.com/terms-condition', '_black'
    );
    // this.navCtrl.navigateForward(['/terms-and-conditions'])
  }

}
