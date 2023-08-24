import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { SeatsService } from '@app/services/seats.service';
import { AmKeyboardService } from '@app/shared/components/am-keyboard/am-keyboard.service';

@Component({
  selector: 'app-contact-information',
  templateUrl: './contact-information.component.html',
  styleUrls: ['./contact-information.component.scss']
})
export class ContactInformationComponent implements OnInit {

  contactInfoForm: FormGroup;
  scanPassport = true;
  genders = ['Hombre', 'Mujer'];

  public isShowKeyboard: boolean = false;

  constructor(
    private router: Router,
    private formBuilder: FormBuilder,
    public keyboardService: AmKeyboardService,
    private seatsService: SeatsService
  ) { }

  ngOnInit() {
    this.contactInfoForm = this.formBuilder.group({
      contactEmail: ['', [Validators.required, Validators.email]],
      contactPhone: ['', Validators.required],
      contactCheck: [false, Validators.required],
    });

    this.keyboardService.getStatusKeyboard().subscribe({
      next: res => {
        this.isShowKeyboard = res
      }
    });

    this.contactInfoForm.valueChanges.subscribe({
      next: console.log
    });

    this.seatsService.cartPnrUpdate(
      "d7028791-42c2-41db-9705-6ddd6ecb8dc1",
      {
        cartId: null,
        travelerInfo: {
          _meta: { class: "" },
          _collection: [
            {
              _meta: {
                class: "BookedTraveler"
              },
              id: "8A28123B0001",
              isSelectedToCheckin: true,
              ancillaries: {
                _meta: {
                  class: "BookedTravelerAncillaryCollection"
                },
                _collection: [
                  {
                    _meta: {
                      class: "TravelerAncillary"
                    },
                    legCode: "MEX_AM_0332_2023-08-23",
                    quantity: 2,
                    ancillary: {
                      _meta: {
                        class: "Ancillary"
                      },
                      bookingIndicator: "01",
                      bookingSource: null,
                      commercialName: "1ST BAG UP TO 55LB 25KG",
                      commisionIndicator: "N",
                      currencyEquivalent: null,
                      currencyPerLegArray: null,
                      currencyPerPassengerArray: null,
                      currency: {
                        currencyCode: "MXN",
                        base: 991,
                        taxDetails: {
                          MXA: 159
                        },
                        totalTax: 159,
                        taxDetailsRefundable: {},
                        totalTaxRefundable: 0,
                        subTotal: 0,
                        total: 1150,
                        totalCPPoints: 0
                      },
                      discountPrice: null,
                      emdConsummedAtIssuance: null,
                      emdType: "2",
                      equipmentType: null,
                      fareGuaranteedIndicator: null,
                      farelogixPrice: false,
                      feeApplicationIndicator: "4",
                      groupCode: "BG",
                      interlineIndicator: "N",
                      isChubbPrice: false,
                      offerCode: null,
                      order: 1,
                      originTotalCost: null,
                      owningCarrierCode: "AM",
                      perUnit: false,
                      points: 0,
                      priceCalcList: null,
                      purchaseIdCP: null,
                      redeemed: false,
                      redeemedCP: false,
                      refundFormIndicator: null,
                      refundIndicator: null,
                      rficCode: "C",
                      rficSubcode: "0IA",
                      segmentIndicator: "P",
                      ssrCode: "ASVC",
                      taxExemption: null,
                      ticketingIndicator: null,
                      ticketUsedForEMDPricing: null,
                      type: "0IA",
                      unitIdCP: null,
                      vendor: "ATP",
                    }
                  },
                ]
              },
              segmentChoices: null
            }
          ]
        },
        _warnings: {
          _meta: {
            class: ""
          },
          _collection: []
        }
      }
    ).subscribe((res) => console.log('res ', res));
  }

  onBack() {
    this.router.navigate(['/passport'])
  }

  onSubmit() {
    if (this.contactInfoForm.valid) {
      console.log('valores Form ', this.contactInfoForm.value);
    }
  }
}
