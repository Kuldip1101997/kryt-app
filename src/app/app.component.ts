import { Component } from '@angular/core';
import { StatusBar, Style } from '@capacitor/status-bar';
import { SafeArea } from 'capacitor-plugin-safe-area';
import { register } from 'swiper/element/bundle';
import { CommonService } from './common.service';
import { TranslateService } from '@ngx-translate/core';
// import { SafeArea } from 'capacitor-plugin-safe-area';

// import { initialize } from '@capacitor-community/safe-area';

// initialize();

register();

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  standalone: false,
})
export class AppComponent {
  language: any
  constructor(
    private common: CommonService,
    private translate: TranslateService,
  ) {
    this.language = localStorage.getItem('transLang');
    if (this.language && this.language != 'undefined') {
      if (this.language == 'en') {
        this.translate.setDefaultLang('en');
      } else {
        this.translate.setDefaultLang('fr');
      }
    } else {
      localStorage.setItem('transLang', 'fr');
      this.translate.setDefaultLang('fr');
    }

    const type = localStorage.getItem('webType')

    this.safeArea()
    if (type) {
      this.common.webType = type
    } else {
      localStorage.setItem('webType', 'Products')
      this.common.webType = 'Products'
    }
  }

  async statusBar() {
    // StatusBar.setOverlaysWebView({ overlay: true });
    // await StatusBar.setBackgroundColor({ color: '#000000' });
    await StatusBar.setStyle({ style: Style.Dark });
  }

  safeArea() {
    SafeArea.getStatusBarHeight().then(({ statusBarHeight }) => {
      console.log(statusBarHeight, 'statusbarHeight');
      document.documentElement.style.setProperty(
        `--safe-area-inset-top`,
        `${statusBarHeight}px`,
      );
    });
    this.statusBar()
    // SafeArea.enable({
    //   config: {
    //     customColorsForSystemBars: true,
    //     statusBarColor: '#ffffff', // transparent
    //     statusBarContent: 'dark',
    //     navigationBarColor: '#ffffff', // transparent
    //     navigationBarContent: 'dark',
    //   },
    // })
  }

}
