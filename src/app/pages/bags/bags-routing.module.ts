import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { BagTagPrintingConfirmComponent } from './bag-tag-printing-confirm/bag-tag-printing-confirm.component';
import { LuggageWeighingComponent } from './luggage-weighing/luggage-weighing.component';
import { LuggageRulesComponent } from './luggage-rules/luggage-rules.component';
import { PrintBagTagComponent } from './print-bag-tag/print-bag-tag.component';
import { BagSelectionComponent } from "./bag-selection/bag-selection.component";
import { BagsDropOffResultComponent } from "pages/bags/bags-drop-off-result/bags-drop-off-result.component";
import { PremierComponent } from './premier/premier.component';
import { BagSelectionCarryonComponent } from './bag-selection-carryon/bag-selection-carryon.component';
import { LuggageWeighingCarryOnComponent } from './luggage-weighing-carryon/luggage-weighing-carryon.component';
import { BagsCarryOnDropOffComponent } from './bags-carryon-drop-off/bags-carryon-drop-off.component';

const routes: Routes = [
  {
    path: 'bagSelection',
    component: BagSelectionComponent,
    title: 'select_luggage'
  },
  {
    path: 'printBagTagConfirm',
    component: BagTagPrintingConfirmComponent,
    title: ''
  },
  {
    path: 'luggageWeighing',
    component: LuggageWeighingComponent,
    title: 'weigh_luggage'
  },
  {
    path: 'print-bagtag',
    component: PrintBagTagComponent,
    title: 'printing_bagtag, TODO: successful_printing'
  },
  {
    path: 'luggage-rules',
    component: LuggageRulesComponent,
    title: ''
  },
  {
    path: 'bagsDropOffResult',
    component: BagsDropOffResultComponent,
    title: ''
  },
  {
    path: 'bagsCarryoOnDropOffResult',
    component: BagsCarryOnDropOffComponent,
    title: ''
  },
  {
    path: 'bagsPremier',
    component: PremierComponent,
    title: 'select_premierluggage, TODO: Modal'
  },
  {
    path: 'bagSelectionCarryon',
    component: BagSelectionCarryonComponent,
    title: 'select_carryon'
  },
  {
    path: 'luggageWeighingCarryOn',
    component: LuggageWeighingCarryOnComponent,
    title: 'weigh_carryon'
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class BagsRoutingModule { }
