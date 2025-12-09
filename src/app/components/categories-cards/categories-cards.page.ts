import { Component, Input, OnInit } from '@angular/core';
import { NavController } from '@ionic/angular';

@Component({
  standalone: false,
  selector: 'app-categories-cards',
  templateUrl: './categories-cards.page.html',
  styleUrls: ['./categories-cards.page.scss'],
})
export class CategoriesCardsPage implements OnInit {
  @Input() item: any;

  constructor(
    private navCtrl: NavController,
  ) { }

  ngOnInit() {
  }

  categoriesFilter(id: any, cat_name: any) {
    this.navCtrl.navigateForward(['/categories-filter'], {
      queryParams: { cat_id: id, cat_name: cat_name },
    });
  }
}
