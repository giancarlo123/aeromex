import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ProhibitedObjectsInt } from 'src/app/interfaces';

@Component({
  selector: 'app-important-info',
  templateUrl: './important-info.component.html',
  styleUrls: ['./important-info.component.sass']
})
export class ImportantInfoComponent implements OnInit {
  important: Array<ProhibitedObjectsInt> = [
    {
      image: 'flammable',
      description: 'Liquids and solids flammable'
    },
    {
      image: 'magnetized',
      description: 'Magnetized materials'
    },
    {
      image: 'radioctive',
      description: 'Radioactive materials'
    },
    {
      image: 'toxic',
      description: 'Substances infectious'
    },
    {
      image: 'peroxid',
      description: 'Organic peroxides'
    },
    {
      image: 'substances',
      description: 'Toxic substances'
    },
    {
      image: 'corrosive',
      description: 'Corrosive chemicals'
    },
    {
      image: 'bomb',
      description: 'Explosives'
    },
    {
      image: 'batteries',
      description: 'Damaged lithium batteries'
    },
    {
      image: 'gases',
      description: 'Gases'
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
