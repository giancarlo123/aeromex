import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { StorageGuard } from './security/storage.guard';

const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/initial/initial.component').then(m => m.InitialComponent),
    data: { title: 'Home' }
  },
  {
    path: 'languages',
    loadComponent: () => import('./pages/languages/languages.component').then(m => m.LanguagesComponent),
    data: { title: 'TODO: languages' }
  },
  {
    path: 'pnr-lookup',
    loadComponent: () => import('./pages/code-reservation/code-reservation.component').then(m => m.CodeReservationComponent),
    data: { title: 'PNR_lookup' }
  },
  {
    path: 'notice-child',
    loadChildren: () => import('./pages/notice-child/notice-child.module').then(m => m.NoticeChildModule),
  },
  {
    path: 'notice-gua',
    loadChildren: () => import('./pages/notice-gua/notice-gua.module').then(m => m.NoticeGuaModule),
  },
  {
    path: 'notice-boardingpass',
    loadChildren: () => import('./pages/notice-boardingpass/notice-boardingpass.module').then(m => m.NoticeBoardingpassModule),
  },
  {
    path: 'find-destination',
    loadComponent: () => import('./pages/find-by-destination/find-by-destination.component').then(m => m.FindByDestinationComponent),
    data: { title: 'destination_lookup' }
  },
  {
    path: 'scan-documents/:type',
    loadComponent: () => import('./pages/scan-documents/scan-documents.component').then(m => m.ScanDocumentsComponent),
    data: { title: 'TODO: Pendiente' }
  },
  {
    path: 'flight-info',
    loadComponent: () => import('./pages/flight-info/flight-info.component').then(m => m.FlightInfoComponent),
    data: { title: 'reservation_status, TODO: docv_reservation' }
  },
  {
    path: 'flight-select',
    loadComponent: () => import('./pages/flight-select/flight-select.component').then(m => m.FlightSelectComponent),
    data: { title: 'flight_select' }
  },
  {
    path: 'choose-passagers',
    loadComponent: () => import('./pages/choose-passagers/choose-passagers.component').then(m => m.ChoosePassagersComponent),
    data: { title: 'passenger_selection' }
  },
  {
    path: 'gender',
    loadComponent: () => import('./pages/gender/gender.component').then(m => m.GenderComponent)
  },
  {
    path: 'frequent-flyer',
    loadChildren: () => import('./pages/frequent-flyer/frequent-flyer.module').then(m => m.FrequentFlyerModule)
  },
  {
    path: 'information',
    canActivateChild: [StorageGuard],
    loadChildren: () => import('./pages/important-info/important-info.module').then(m => m.ImportantInfoModule)
  },
  {
    path: 'payment',
    canActivateChild: [StorageGuard],
    loadChildren: () => import('./pages/payment/payment.module').then(m => m.PaymentModule)
  },
  {
    path: 'seat',
    canActivateChild: [StorageGuard],
    loadChildren: () => import('pages/seats/seats.module').then(m => m.SeatsModule)
  },
  {
    path: 'menuPassengerSelection',
    loadComponent: () => import('./pages/menu-passenger-selection/menu-passenger-selection.component').then(m => m.MenuPassengerSelectionComponent),
    data: { title: 'travelhub_menu' }
  },
  {
    path: 'review-bags',
    canActivateChild: [StorageGuard],
    loadChildren: () => import('./pages/bags/bags.module').then(m => m.BagsModule)
  },
  {
    path: 'printingBoardinPasses',
    loadComponent: () => import('./pages/printing-boarding-passes/printing-boarding-passes.component').then(m => m.PrintingBoardingPassesComponent),
    data: { title: 'printing_boardingpass, TODO: successful_printing' }
  },
  {
    path: 'printingBoardinPasses2',
    loadComponent: () => import('./pages/printing-boarding-passes2/printing-boarding-passes2.component').then(m => m.PrintingBoardingPasses2Component),
    data: { title: 'printing_boardingpass' }
  },
  {
    path: 'printingBoardinPasses3',
    loadChildren: () => import('./pages/printing-boarding-passes3/printing-boarding-passes3.module').then(m => m.PrintingBoardingPassesModule3),
    data: { title: 'printing_boardingpass' }
  },
  {
    path: 'pax',
    canActivateChild: [StorageGuard],
    loadChildren: () => import('./pages/pax/pax.module').then(m => m.PaxModule)
  },
  {
    path: 'srIrops',
    loadChildren: () => import('./pages/srIrops/srIrops.module').then(m => m.SrIropsModule)
  },
  {
    path: 'admin',
    loadComponent: () => import('./pages/admin/admin.component').then(m => m.AdminComponent)
  },
  {
    path: 'cuss',
    loadComponent: () => import('./cuss/pocEmbross.component').then(m => m.EmbrossComponent)
  },
  {
    path: 'fullStory',
    loadComponent: () => import('./pocs/fs/fullStory.component').then(m => m.FullStoryComponent)
  },
  {
    path: 'ga4',
    loadComponent: () => import('./pocs/ga4/ga4.component').then(m => m.Ga4Component)
  },
  {
    path: '**',
    redirectTo: ''
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
