import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FindByDestinationComponent } from './find-by-destination.component';
import { FindByDestinationRoutingModule } from './find-by-destination-routing.module';
import { SharedModule } from 'src/app/shared/shared.module';

@NgModule({
  declarations: [
    FindByDestinationComponent
  ],
  imports: [
    CommonModule,
    FindByDestinationRoutingModule,
    SharedModule
  ]
})
export class FindByDestinationModule { }
