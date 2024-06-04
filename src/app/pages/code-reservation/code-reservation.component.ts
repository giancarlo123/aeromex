import { Component, OnDestroy, OnInit } from '@angular/core';
import { Validators, FormBuilder, FormGroup } from '@angular/forms';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { FinderpnrModalComponent } from '@modals/finderpnr-modal/finderpnr-modal.component';
import { ApiService } from "@services/api.service";
import { Router } from '@angular/router';
import { MessagesService } from '@services/messages.service';
import {ErrorInt, PassportInfoInt} from '@interfaces/';
import { GlobalsService } from '@services/globals.service';
import { Subscription } from "rxjs";
import PNRValdation from '@utils/validations/pnr.validation';
import { AmKeyboardService } from '@components/am-keyboard/am-keyboard.service';
import { TimerEnum } from "@enums/timer.enum";
import { Reservation } from '@app/models/reservation.model';
import { CodesError, CodesErrorJSON, TypesErrors } from '@app/enums/errors.enum';
import { TranslateService } from '@ngx-translate/core';
import {SharedModule} from "@shared/shared.module";
import {CommonModule} from "@angular/common";
import {AdminService} from "@services/admin.service";
import { LookUpPnrService } from '@app/services/look-up-pnr.service';
import {BarcodeDeviceService, PassportReaderDeviceService} from "@services/devices";
import {messageParamsGeneric, unsubscribe, validatePNR} from "@app/utils";

@Component({
  standalone: true,
  selector: 'app-code-reservation',
  templateUrl: './code-reservation.component.html',
  styleUrls: ['./code-reservation.component.scss'],
  imports: [SharedModule, CommonModule],
})
export class CodeReservationComponent implements OnInit, OnDestroy {

  //#region Vars
  loading = false;
  inactiveTimer = TimerEnum
  language: string = '';
  isFocusInput = false;
  pnrLookupFailureCount: number = 0;

  lookup: Reservation[];
  suscribtions: Subscription[] = [];
  pnrForm: FormGroup;

  //#endregion Vars

  constructor(
    private modalService: NgbModal,
    private apiService: ApiService,
    private global: GlobalsService,
    private message: MessagesService,
    private router: Router,
    private formBuilder: FormBuilder,
    private keyboardServ: AmKeyboardService,
    private traslateService: TranslateService,
    private _barcodeServ: BarcodeDeviceService,
    private _passportReaderServ: PassportReaderDeviceService,
    private admin: AdminService,
    private _lookUpPnrService: LookUpPnrService
  ) { }

  ngOnInit(): void {
    this.language = this.traslateService.currentLang;
    this.initForm();
    this.global.isMultiFlights = false;
    //this.showModalIrops();
    this.initDevice();
  }

  ngOnDestroy(): void {
    unsubscribe(this.suscribtions);
    this.keyboardServ.destroy();
  }

  //#region Functions internals
  initForm() {
    this.pnrForm = this.formBuilder.group({
      pnr: ['', [
        Validators.required,
        PNRValdation.PNRmatch()
      ]]
    });
  }

  initDevice() {
    this._barcodeServ.enable();
    this._passportReaderServ.enable();
    const barcodeSub = this._barcodeServ.listen().subscribe({
      next: (pnr) => { this.successReadBarcode(pnr) },
      error: (err) => {
        this.message.errorMessage({ title: 'Errror', text: err.toString(), typesError: TypesErrors.PP_SCAN_FAIL })
      }
    })
    this.suscribtions.push(barcodeSub);

    const passportSub = this._passportReaderServ.listen().subscribe({
      next: (passportInfo) => { this.successReadPassport(passportInfo) },
      error: (err) => {
        this.message.errorMessage({ title: 'Errror', text: err.toString(), typesError: TypesErrors.PP_SCAN_FAIL })
      }
    });
    this.suscribtions.push(passportSub);

  }

  successReadBarcode(pnr) {
    console.log('[Lectura de barcode]',pnr)
    if (validatePNR(pnr)) {
      this.apiLookupPNR(pnr);
    } else {
      //this._messages.errorMessage({ typesError: TypesErrors.RESERVATION_ERROR_CODE});
    }
  }

  successReadPassport(passportInfo: PassportInfoInt) {
    const firstName = passportInfo.firstName;
    const lastName = passportInfo.lastName
    if (!firstName || !lastName) {
      this.message.errorMessage({ typesError: TypesErrors.RESERVATION_NOT_FOUND });
      return;
    } else {
      this._passportReaderServ.disable();
      this.global.setDataPassportInfoToPnrLookUp(passportInfo);
      this.lookupPNRDestination();
    }
  }

  openCodeInfoModal(): void {
    const modalRef = this.modalService.open(FinderpnrModalComponent,
      {
        centered: true,
        size: 'xl',
        backdrop: 'static',
        keyboard: false
      });
  }

  showClear(): boolean {
    let validate = true;
    const field = this.pnrForm.get('pnr');
    if (field && field.value) {
      validate = field.value.length === 0;
    }
    return validate;
  }

  setFocusPnr() {
    const pnrField = document.getElementById('pnr');
    if (pnrField) {
      pnrField.focus();
    }
  }

  formIsInvalid(): boolean {
    return this.pnrForm.invalid;
  }

  //#endregion Functions internals

  //#region Apis
  apiLookupPNR(pnr) {
    const suscribeMember = this.apiService.lookupPNR(pnr).subscribe({
      next: (response: Reservation[]) =>{
        this._lookUpPnrService.successLookUpPnr(response,'PNR')
      },
      error: (error: ErrorInt) => {
        console.log('error ', error, error.error);

        this.loading = false;
        this.pnrLookupFailureCount++;
        if (this.pnrLookupFailureCount >= 2) {
            this.message.printErrorCard(TypesErrors.PNR_LOOKUP_FAILURE , error?.error,pnr);
        }
        if (this.isCodeError(error?.error?.code)) {
          this.message.error({
            error:error
          },error?.error?.code, CodesErrorJSON.ERROR_FROM_JSON,
          {
            backgroundColorModal: 'am-light',
            showButton: true,
            showIconImage: true,
            urlIconImage: '../../../../../assets/images/Reload_Search.svg',
            buttonCopy: 'errorMsj.msj.button',
            colorFontButton: 'white-font',
            backGroundButton:'search-bg',
            fontWeightTitleError: '600',
            sizeModal: 'sd'
          })
          //this.message.errorMessage({ typesError: TypesErrors.RESERVATION_PNR_NOT_FOUND }, this.setFocusPnr);
        } else {
          this.message.errorMessage({ typesError: TypesErrors.RESERVATION_NOT_FOUND }, this.setFocusPnr);
        }
      },
      complete: ()=> {
        this.loading = false;
      },
    });
    this.suscribtions.push(suscribeMember);
  }

  //#endregion Apis

  //#region Events

  isCodeError(code: string): code is CodesError {
    return Object.values(CodesError).includes(code as CodesError);
  }

  onFindByDestination() {
    this.router.navigate(['/find-destination'])
  }

  onScanDoctos(type: string) {
    this.router.navigate(['/scan-documents/', type]);
  }

  onBack() {
    if (this.isFocusInput === true) {
      this.isFocusInput = false;
      this.onPNRClear()
      this.keyboardServ.destroy();

    }
    else {
      this.router.navigate(['']);
    }
  }
  lookupPNRDestination() {
    const {firstName, lastName} = this.global.getDataPassportInfoToPnrLookUp();
    const from = this.admin.admin.Location//'MEX'
    const postData = { from, fname: firstName.toLocaleUpperCase(), lname:lastName.toLocaleUpperCase() }
    this.apiService.lookupPNRByDestination(postData).subscribe({
      next: (response: Reservation[]) =>{
        this._lookUpPnrService.successLookUpPnr(response,'PNR')
      },
      error: (error: ErrorInt) => {
        if(this.isCodeError(error?.error?.code)) {
          this.message.printErrorCard(TypesErrors.DEST_SEARCH_FAIL , error?.error);
          this.message.errorMessageDestination({error})
        } else {
          this.message.error({error}, error?.error?.code,'', messageParamsGeneric)
        }
      },
      complete() { }
    });
  }

  onPNRClear() {
    this.pnrForm.reset()
  }

  onLookupPNR() {
    if (this.pnrForm.valid) {
      this.loading = true;
      this.keyboardServ.destroy();
      const { pnr } = this.pnrForm.value;
      this.apiLookupPNR(pnr);
    } else {

    }
  }
  //#endregion Events
}
