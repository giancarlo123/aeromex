import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { LocalDataService } from "@services/local-data.service";
import { ApiService } from "@services/api.service";
import { GlobalsService } from '@services/globals.service';
import { TranslateService } from '@ngx-translate/core';
import { UrlService } from '@app/services/url.service';

@Component({
  selector: 'app-luggage-rules',
  templateUrl: './luggage-rules.component.html',
  styleUrls: ['./luggage-rules.component.scss']
})
export class LuggageRulesComponent implements OnInit {

  selectedButton = 1;
  location: any;
  selectedTrip: any;
  cabin: any;
  luggageRulesData: any
  language: string = '';
  previousUrl: string = '/review-bags/bagSelection';

  constructor(
    private router: Router,
    private localServ: LocalDataService,
    private apiService: ApiService,
    private global: GlobalsService,
    private traslateService: TranslateService,
    private _urlService: UrlService) {}

  ngOnInit(): void {
    this.selectedTrip = this.global.getReservation();
    this.initListenUrl()
    setTimeout(() => {
      let language = this.traslateService.currentLang;
      this.language = language.replace('-', '_')
      this.cabin = ('Y' === this.selectedTrip.flightSummary._bookingCabin) ? "MAIN" : "PREMIER";
      this.selectButton('MEXICO',1);
    }, 100);
    
    
  }

  initListenUrl(){
    this._urlService.previousUrl$.subscribe(url=>{
      this.previousUrl = url;
    })
  }

  onClose() {
    this.router.navigate([this.previousUrl]);
  }

  selectButton(value, buttonIndex) {
    this.selectedButton = buttonIndex;
    this.luggageRulesData = this.localServ.bagRules[value][this.cabin][this.language]
    console.log('luggageRulesData.checkedIn.weight',this.luggageRulesData);
  }

}
