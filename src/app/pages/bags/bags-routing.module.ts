import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { BagTagPrintingConfirmComponent } from './bag-tag-printing-confirm/bag-tag-printing-confirm.component';
import { LuggageWeighingComponent } from './luggage-weighing/luggage-weighing.component';
import { LuggageRulesComponent } from './luggage-rules/luggage-rules.component';
import { PrintBagTagComponent } from './print-bag-tag/print-bag-tag.component';

const routes: Routes = [
  {
    path: '',
    component: BagTagPrintingConfirmComponent
  },
  {
    path: 'luggage-weighing',
    component: LuggageWeighingComponent
  },
  {
    path: 'print-bagtag',
    component: PrintBagTagComponent
  },
  {
    path: 'luggage-rules',
    component: LuggageRulesComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class BagsRoutingModule { }
