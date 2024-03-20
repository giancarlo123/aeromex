import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { LocalDataService } from "@services/local-data.service";
import { ApiService } from "@services/api.service";
import { GlobalsService } from '@services/globals.service';
import { TranslateService } from '@ngx-translate/core';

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
  constructor(
    private router: Router,
    private localServ: LocalDataService,
    private apiService: ApiService,
    private global: GlobalsService,
    private traslateService: TranslateService,) {}

  ngOnInit(): void {
    this.selectedTrip = this.global.getReservation();
    setTimeout(() => {
      let language = this.traslateService.currentLang;
      this.language = language.replace('-', '_')
      this.cabin = ('Y' === this.selectedTrip.flightSummary._bookingCabin) ? "MAIN" : "PREMIER";
      this.selectButton('MEXICO',1);
    }, 100);

  }

  onClose() {
    this.router.navigate(['/review-bags/bagSelection']);
  }

  selectButton(value, buttonIndex) {
    this.selectedButton = buttonIndex;
    this.luggageRulesData = this.localServ.bagRules[value][this.cabin][this.language]
  }

}
