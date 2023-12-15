import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ApiService } from '@app/services/api.service';
import { GlobalsService } from '@app/services/globals.service';
import { ProhibitedObjectsInt } from '@interfaces/';

@Component({
  selector: 'app-important-info',
  templateUrl: './important-info.component.html',
  styleUrls: ['./important-info.component.scss']
})
export class ImportantInfoComponent implements OnInit {
  important: Array<ProhibitedObjectsInt> = [
    {
      description: "importantInfo.bagNotContaint.flammable",
      image: 'flammable',
    },
    {
      description: "importantInfo.bagNotContaint.magnetizedMaterials",
      image: 'magnetized',
    },
    {
      description: "importantInfo.bagNotContaint.radioactiveMaterials",
      image: 'radioctive',
    },
    {
      description: "importantInfo.bagNotContaint.infectiousSubstances",
      image: 'toxic',
    },
    {
      description: "importantInfo.bagNotContaint.organicPeroxides",
      image: 'peroxid',
    },
    {
      description: "importantInfo.bagNotContaint.toxicSubstances",
      image: 'substances',
    },
    {
      description: "importantInfo.bagNotContaint.corrosiveChemicals",
      image: 'corrosive',
    },
    {
      description: "importantInfo.bagNotContaint.explosives",
      image: 'bomb',
    },
    {
      description: "importantInfo.bagNotContaint.damagedBatteries",
      image: 'batteries',
    },
    {
      description: "importantInfo.bagNotContaint.gases",
      image: 'gases',
    }
  ];
  pnrLookup: any;
  cartId: string;

  constructor(
    private router: Router,
    private apiServ: ApiService,
    private globalServ: GlobalsService
  ) {
    this.pnrLookup = this.globalServ.getPNRLookup();
    this.cartId = this.pnrLookup[0]?._apiCart?._cartId;
  }

  ngOnInit(): void {
  }

  onBack() {
    this.router.navigate(['/choose-passagers']);
  }

  onContinue() {
    this.router.navigate(['/seat']);

    /*this.apiServ.checkin(this.cartId).subscribe({
      next: (res) => {
        console.log('res checkin ', res);

        if (res.mustOfferOverbooking) {
          this.globalServ.setOverbookingFlow(true);
        } else {
          this.globalServ.setOverbookingFlow(false);
        }

        if (res.issuedBagTags && res.issuedBagTags.length > 0) {
          this.globalServ.setCurrentBagTag(res.issuedBagTags[0]);
        }

      }
    });*/
  }

  onViewPrivacy() {
    this.router.navigate(['/information/privacy-policy'])
  }

}
