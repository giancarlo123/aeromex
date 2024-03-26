import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { BagsRoutingModule } from './bags-routing.module';
import { LuggageWeighingComponent } from './luggage-weighing/luggage-weighing.component';
import { LuggageRulesComponent } from './luggage-rules/luggage-rules.component';
import { SharedModule } from '@app/shared/shared.module';
import { BagTagPrintingConfirmComponent } from './bag-tag-printing-confirm/bag-tag-printing-confirm.component';
import { PrintBagTagComponent } from './print-bag-tag/print-bag-tag.component';
import { TranslateModule } from '@ngx-translate/core';
import { BagsDropOffResultComponent } from './bags-drop-off-result/bags-drop-off-result.component';
import { PremierComponent } from './premier/premier.component';
import { BagSelectionCarryonComponent } from './bag-selection-carryon/bag-selection-carryon.component';
import { LuggageWeighingCarryOnComponent } from './luggage-weighing-carryon/luggage-weighing-carryon.component';
import { BagSelectionComponent } from './bag-selection/bag-selection.component';
import { BagsCarryOnDropOffComponent } from './bags-carryon-drop-off/bags-carryon-drop-off.component';

@NgModule({
  declarations: [
    LuggageWeighingComponent,
    LuggageRulesComponent,
    BagTagPrintingConfirmComponent,
    PrintBagTagComponent,
    PremierComponent,
    PrintBagTagComponent,
    BagSelectionComponent,
    BagsDropOffResultComponent,
    PremierComponent,
    BagSelectionCarryonComponent,
    LuggageWeighingCarryOnComponent,
    BagsCarryOnDropOffComponent
  ],
  imports: [
    CommonModule,
    BagsRoutingModule,
    SharedModule,
    TranslateModule
  ]
})
export class BagsModule { }
