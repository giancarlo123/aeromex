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
  constructor(private router: Router, private localServ: LocalDataService, private apiService: ApiService
    , private global: GlobalsService, private traslateService: TranslateService,) {
    this.selectedTrip = this.global.getReservation();
    /*this.apiService.getKioskProfile().subscribe((res) =>
      res._collection.forEach(element => {
        if (element.name == 'Location') {
          this.location = element;
        }
      })
    )*/

  }

  ngOnInit(): void {
    // this.selectButton(this.selectedButton,1);
    setTimeout(() => {
      let language = this.traslateService.currentLang;
      console.log(language,' lsdkjhfhskjhsdfk')
      this.language = language.replace('-', '_')
      this.cabin = ('Y' === this.selectedTrip.flightSummary._bookingCabin) ? "MAIN" : "PREMIER";
      if (this.location.value == 'MEX')
        this.location = 'MEXICO'
      this.luggageRulesData = this.localServ.bagRules[this.location][this.cabin][this.language]
      console.log(this.language,this.cabin,this.luggageRulesData )
    }, 100);

  }

  onClose() {
    this.router.navigate(['/review-bags']);
  }

  selectButton(value, buttonIndex) {
    this.selectedButton = buttonIndex;
    this.luggageRulesData = this.localServ.bagRules[value][this.cabin][this.language]
  }

}
