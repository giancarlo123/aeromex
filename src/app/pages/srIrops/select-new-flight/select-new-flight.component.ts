import { Component, OnInit } from '@angular/core';
import { GlobalsService } from '@app/services/globals.service'
import { IropsService } from '@app/services/irops.service';
import {Router} from "@angular/router";

@Component({
  selector: 'app-select-new-flight',
  templateUrl: './select-new-flight.component.html',
  styleUrls: ['./select-new-flight.component.scss']
})
export class SelectNewFlightComponent implements OnInit {

  validatecontinue: boolean = false;
  listFlights: any[];
  toggleTextButton = '';

  constructor(
    private _globalService: GlobalsService,
    private _iropsService: IropsService,
    private _router: Router
  ) { }

  ngOnInit(): void {
    this._iropsService.getDetails(this._iropsService.pnrResponse)
        .subscribe({
          next: (res) => {
            this.listFlights = res?._collection[0]?._collection || [];
        }});
  }

  activeContinue() {
    if (this.validatecontinue) {
      this.validatecontinue = false;
      this.toggleTextButton = 'Sin costo';
    } else {
      this.validatecontinue = true;
      this.toggleTextButton = 'Seleccionado';
    }

  }

  onBack() {
    this._router.navigate(['/srIrops/newFlight']);
  }

}
