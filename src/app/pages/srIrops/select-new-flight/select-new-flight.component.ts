import { Component, OnInit } from '@angular/core';
import { GlobalsService } from '@app/services/globals.service'
import { IropsService } from '@app/services/irops.service';
import { Router } from "@angular/router";

@Component({
  selector: 'app-select-new-flight',
  templateUrl: './select-new-flight.component.html',
  styleUrls: ['./select-new-flight.component.scss']
})
export class SelectNewFlightComponent implements OnInit {
  selectFlight:[]
  validatecontinue: boolean = false;
  listFlights: any[];
  toggleTextButton = '';

  constructor(
    private _globalService: GlobalsService,
    private _iropsService: IropsService,
    private _router: Router
  ) { }

  ngOnInit(): void {
    console.log('Get PNR ', this._iropsService.pnrResponse)
    this._iropsService.getDetails(this._iropsService.pnrResponse)
      .subscribe(res => {
        this.selectFlight = res._collection[0]._collection
        console.log('********************** responbseeee' , res._collection[0]._collection
        )
      })
  }



  onBack() {
    this._router.navigate(['/srIrops/newFlight']);
  }

  validateCheck(response){
    this.validatecontinue = response
  }

}
