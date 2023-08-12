import {AfterViewInit, Component, ElementRef, OnInit, ViewChild} from '@angular/core';
import {FormBuilder, FormControl, FormGroup, Validators} from "@angular/forms";
import {SelectModalComponent} from "@modals/select-modal/select-modal.component";
import {NgbModal} from "@ng-bootstrap/ng-bootstrap";
import {MessagesService} from "@services/messages.service";
import {CountriesInt, SelectModalData} from "@interfaces/*";
import {LocalDataService} from "@services/local-data.service";
import {TranslateService} from "@ngx-translate/core";

@Component({
  selector: 'app-residence',
  templateUrl: './residence.component.html',
  styleUrls: ['./residence.component.scss']
})
export class ResidenceComponent implements OnInit, AfterViewInit {
  formResidence: FormGroup;
  currentLang = '';
  countries: CountriesInt[] = [];
  @ViewChild('residence', {static: true}) residence!: ElementRef;
  constructor(
    private fB: FormBuilder,
    private massageServ:MessagesService,
    private localServ: LocalDataService,
    localeServ: TranslateService
  ) {
    this.currentLang = localeServ.currentLang.replace("-", "_");
    this.formResidence = fB.group({
      residence: [ '' , [ Validators.required ]]
    })

  }

  ngAfterViewInit(): void {
    this.residence.nativeElement.focus();
  }



  ngOnInit(): void {
  }

  clearField(field) {
    this.countries = []
    this.formResidence.get(field)?.reset();
  }

  showModal() {
    const backup = this.countries[0] || null ;
    this.countries = [];
    const options: SelectModalData = {
      title: 'modalSelect.residence.title',
      subtitle: 'modalSelect.residence.subtitle',
      notice: 'modalSelect.residence.notice',
      list: this.localServ.countries
    }
    this.massageServ.showListSelect(options)
      .then(res => {
        this.countries.push(res);
        setTimeout(() => {
          this.formResidence.get('residence').setValue(res.country);
        }, 400)

      })
      .catch(() => {
        if (backup) {
          this.countries.push(backup)
        }
      })
      .finally()
  }

}
