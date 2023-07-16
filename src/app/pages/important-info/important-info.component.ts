import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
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

  constructor(
    private router: Router
  ) { }

  ngOnInit(): void {
  }

  onBack() {
    this.router.navigate(['/choose-passagers']);
  }

  onContinue() {
    this.router.navigate(['/review-seats']);
  }

  onViewPrivacy() {
    this.router.navigate(['/information/privacy-policy'])
  }

}
