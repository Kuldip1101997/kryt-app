import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { NavController } from '@ionic/angular';
import { CommonService } from 'src/app/common.service';
import { ServiceService } from 'src/app/service.service';
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';
import { contryCode } from 'src/app/contryCode';
import { StatusBar, Style } from '@capacitor/status-bar';

@Component({
  standalone: false,
  selector: 'app-profile',
  templateUrl: './profile.page.html',
  styleUrls: ['./profile.page.scss'],
})
export class ProfilePage implements OnInit {
  profileModel: any = {
    fullName: "",
    email: "",
    phoneNumber: "",
  }
  submitted: any = false;
  contryCodes: any = '';
  imagesSource: any;
  isEdit: any = false;
  profileData: any = {};
  allContryCode: any = [];
  constructor(
    private navCtrl: NavController,
    private common: CommonService,
    private service: ServiceService,
    private route: ActivatedRoute
  ) {
    console.log(contryCode);
    this.allContryCode = contryCode;
    console.log(this.allContryCode);
  }

  ngOnInit() {
  }

  async statusBar() {
    await StatusBar.setStyle({ style: Style.Light });
  }

  ionViewWillEnter() {
    this.getProfile()
    this.statusBar()
  }

  goBack() {
    this.navCtrl.back();
  }

  takePicture = async () => {
    const image: any = await Camera.getPhoto({
      quality: 90,
      allowEditing: false,
      resultType: CameraResultType.Uri,
      source: CameraSource.Prompt,
    });

    console.log(image);
    const response = await fetch(image.webPath);
    const blob = await response.blob();
    console.log(blob);
    // Convert the captured image to Base64
    const name = `${new Date().getTime()}.png`;
    const data = new FormData();
    data.append('file', blob, name);
    // this.common.showLoading();
    this.service.fileupload(data).subscribe(
      (res: any) => {
        // this.common.hideLoading();
        console.log(res);
        if (res.status) {
          this.imagesSource = res.data.file;
          this.common.presentToaster(res?.data?.message);
        }
      },
      (err) => {
        // this.common.hideLoading();
        console.log(err);
        this.common.presentToaster(err?.error?.message);
      }
    );
    const reader: any = new FileReader();
    reader.onloadend = () => {
      const base64Data = reader.result.split(',')[1];
      // this.imagesSource = 'data:image/jpeg;base64,' + base64Data;
      // Now, you have the base64Data.
    };
    reader.readAsDataURL(blob);
  };

  getProfile() {
    this.common.showLoading();
    this.service.getProfile().subscribe(
      (res: any) => {
        this.common.hideLoading();
        if (res.status) {
          console.log(res);
          this.profileData = res.data
          this.profileModel = {
            fullName: res.data.username,
            email: res.data.email,
            phoneNumber: res.data.number,
          }

          const d = contryCode.find((f: any) =>
            f.name.toLowerCase() === res?.data?.shiping_address?.country?.name?.toLowerCase()
          )
          this.contryCodes = d?.code
          console.log(this.contryCodes)
          // this.selectedContry = d.name
          this.imagesSource = res.data?.profile;
          console.log(this.imagesSource)
          localStorage.setItem('userDetail', JSON.stringify(res?.data))
        }
      },
      (err) => {
        this.common.hideLoading();
        console.log(err);
        this.common.presentToaster(err?.error?.message);
      }
    );
  }

  updateProfile(profileForm: any) {
    if (profileForm.form.invalid) {
      this.submitted = true
      return
    }
    console.log(this.profileModel)
    const data = {
      username: this.profileModel.fullName,
      email: this.profileModel.email,
      phone: this.profileModel.phoneNumber,
      profile: this.imagesSource,
    }
    console.log(data)
    this.common.showLoading();
    this.service.updateProfile(data).subscribe(
      (res: any) => {
        this.common.hideLoading();
        console.log(res);
        if (res.status) {
          this.getProfile()
          this.submitted = false
          this.isEdit = false
        }
        // this.common.presentToaster(res?.data?.message)
      },
      (err) => {
        this.common.hideLoading();
        console.log(err);
        this.common.presentToaster(err?.error?.message);
      }
    );
  }
}
