import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';
const token = localStorage.getItem('token')

const routes: Routes = [
  {
    path: '',
    // redirectTo: token ? '/tabs/home' : '/sign-in',
    redirectTo: '/tabs/home',
    pathMatch: 'full'
  },
  {
    path: '',
    loadChildren: () => import('./tabs/tabs.module').then(m => m.TabsPageModule)
  },
  {
    path: 'sign-in',
    loadChildren: () => import('./pages/sign-in/sign-in.module').then(m => m.SignInPageModule)
  },
  {
    path: 'sign-up',
    loadChildren: () => import('./pages/sign-up/sign-up.module').then(m => m.SignUpPageModule)
  },
  {
    path: 'forgot-password',
    loadChildren: () => import('./pages/forgot-password/forgot-password.module').then(m => m.ForgotPasswordPageModule)
  },
  {
    path: 'home',
    loadChildren: () => import('./pages/home/home.module').then(m => m.HomePageModule)
  },
  {
    path: 'categories',
    loadChildren: () => import('./pages/categories/categories.module').then(m => m.CategoriesPageModule)
  },
  {
    path: 'notificaitons',
    loadChildren: () => import('./pages/notificaitons/notificaitons.module').then(m => m.NotificaitonsPageModule)
  },
  {
    path: 'cart',
    loadChildren: () => import('./pages/cart/cart.module').then(m => m.CartPageModule)
  },
  {
    path: 'product-card',
    loadChildren: () => import('./components/product-card/product-card.module').then(m => m.ProductCardPageModule)
  },
  {
    path: 'categories-card',
    loadChildren: () => import('./components/categories-card/categories-card.module').then(m => m.CategoriesCardPageModule)
  },
  {
    path: 'orders',
    loadChildren: () => import('./pages/orders/orders.module').then(m => m.OrdersPageModule)
  },
  {
    path: 'orders-details',
    loadChildren: () => import('./pages/orders-details/orders-details.module').then(m => m.OrdersDetailsPageModule)
  },
  {
    path: 'privacy-policy',
    loadChildren: () => import('./pages/privacy-policy/privacy-policy.module').then(m => m.PrivacyPolicyPageModule)
  },
  {
    path: 'terms-and-conditions',
    loadChildren: () => import('./pages/terms-and-conditions/terms-and-conditions.module').then(m => m.TermsAndConditionsPageModule)
  },
  {
    path: 'product-view',
    loadChildren: () => import('./pages/product-view/product-view.module').then(m => m.ProductViewPageModule)
  },
  {
    path: 'product-details',
    loadChildren: () => import('./pages/product-details/product-details.module').then(m => m.ProductDetailsPageModule)
  },
  {
    path: 'settings',
    loadChildren: () => import('./pages/settings/settings.module').then(m => m.SettingsPageModule)
  },
  {
    path: 'profile',
    loadChildren: () => import('./pages/profile/profile.module').then(m => m.ProfilePageModule)
  },
  {
    path: 'help-and-support',
    loadChildren: () => import('./pages/help-and-support/help-and-support.module').then(m => m.HelpAndSupportPageModule)
  },
  {
    path: 'about-app',
    loadChildren: () => import('./pages/about-app/about-app.module').then(m => m.AboutAppPageModule)
  },
  {
    path: 'search',
    loadChildren: () => import('./pages/search/search.module').then(m => m.SearchPageModule)
  },
  {
    path: 'product-cards',
    loadChildren: () => import('./components/product-cards/product-cards.module').then(m => m.ProductCardsPageModule)
  },
  {
    path: 'categories-cards',
    loadChildren: () => import('./components/categories-cards/categories-cards.module').then(m => m.CategoriesCardsPageModule)
  },
  {
    path: 'product-details-business',
    loadChildren: () => import('./pages/product-details-business/product-details-business.module').then(m => m.ProductDetailsBusinessPageModule)
  },
  {
    path: 'support',
    loadChildren: () => import('./pages/support/support.module').then(m => m.SupportPageModule)
  },
  {
    path: 'inbox',
    loadChildren: () => import('./pages/inbox/inbox.module').then(m => m.InboxPageModule)
  },
  {
    path: 'categories-filter',
    loadChildren: () => import('./pages/categories-filter/categories-filter.module').then(m => m.CategoriesFilterPageModule)
  },
];
@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule { }
