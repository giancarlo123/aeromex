import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: '',
    loadChildren: () => import('./pages/initial/initial.module').then(m => m.InitialModule)
  },
  {
    path: 'languages',
    loadChildren: () => import('./pages/languages/languages.module').then(m => m.LanguagesModule)
  },
  {
    path: 'pnr-lookup',
    loadChildren: () => import('./pages/code-reservation/code-reservation.module').then(m => m.CodeReservationModule)
  },
  {
    path: 'find-destination',
    loadChildren: () => import('./pages/find-by-destination/find-by-destination.module').then(m => m.FindByDestinationModule)
  },
  {
    path: 'scan-documents/:type',
    loadChildren: () => import('./pages/scan-documents/scan-documents.module').then(m => m.ScanDocumentsModule)
  },
  {
    path: 'flight-info',
    loadChildren: () => import('./pages/flight-info/flight-info.module').then(m => m.FlightInfoModule)
  },
  {
    path: 'choose-passagers',
    loadChildren: () => import('./pages/choose-passagers/choose-passagers.module').then(m => m.ChoosePassagersModule)
  },
  {
    path: 'frequent-flyer',
    loadChildren: () => import('./pages/frequent-flyer/frequent-flyer.module').then(m => m.FrequentFlyerModule)
  },
  {
    path: 'information',
    loadChildren: () => import('./pages/important-info/important-info.module').then(m => m.ImportantInfoModule)
  },
  {
    path: 'review-seats',
    loadChildren: () => import('./pages/review-seats/review-seats.module').then(m => m.ReviewSeatsModule)
  },
  {
    path: 'payment',
    loadChildren: () => import('./pages/payment/payment.module').then(m => m.PaymentModule)
  },
  {
    path: 'seatMap',
    loadChildren: () => import('./pages/select-seat/select-seat.module').then(m => m.SelectSeatModule)
  },
  {
    path: 'menuPassengerSelection',
    loadChildren: () => import('./pages/menu-passenger-selection/menu-passenger-selection.module').then(m => m.MenuPassengerSelectionModule)
  },
  {
    path: 'review-bags',
    loadChildren: () => import('./pages/bags/bags.module').then(m => m.BagsModule)
  },
  {
    path: 'printingBoardinPasses',
    loadChildren: () => import('./pages/printing-boarding-passes/printing-boarding-passes.module').then(m => m.PrintingBoardingPassesModule)
  },
  {
    path: 'scan-passport',
    loadChildren: () => import('./pages/scan-passport/scan-passport.module').then(m => m.ScanpassportModule)
  },
  {
    path: 'pax',
    loadChildren: () => import('./pages/pax/pax.module').then(m => m.PaxModule)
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
