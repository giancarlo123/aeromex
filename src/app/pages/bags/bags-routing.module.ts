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
    data: { title: 'select_luggage' }
  },
  {
    path: 'printBagTagConfirm',
    component: BagTagPrintingConfirmComponent,
    data: { title: '' }
  },
  {
    path: 'luggageWeighing',
    component: LuggageWeighingComponent,
    data: { title: 'weigh_luggage' }
  },
  {
    path: 'print-bagtag',
    component: PrintBagTagComponent,
    data: { title: 'printing_bagtag, TODO: successful_printing' }
  },
  {
    path: 'luggage-rules',
    component: LuggageRulesComponent,
    data: { title: '' }
  },
  {
    path: 'bagsDropOffResult',
    component: BagsDropOffResultComponent,
    data: { title: 'successful_baggagedrop' }
  },
  {
    path: 'bagsCarryoOnDropOffResult',
    component: BagsCarryOnDropOffComponent,
    data: { title: 'successful_baggagedrop_tocarryon' }
  },
  {
    path: 'bagsPremier',
    component: PremierComponent,
    data: { title: 'select_premierluggage, TODO: Modal' }
  },
  {
    path: 'bagSelectionCarryon',
    component: BagSelectionCarryonComponent,
    data: { title: 'select_carryon' }
  },
  {
    path: 'luggageWeighingCarryOn',
    component: LuggageWeighingCarryOnComponent,
    data: { title: 'weigh_carryon' }
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class BagsRoutingModule { }
