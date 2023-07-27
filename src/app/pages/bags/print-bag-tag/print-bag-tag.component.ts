import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { FLOW_FOOTER } from '@enums/index';

@Component({
  selector: 'app-print-bag-tag',
  templateUrl: './print-bag-tag.component.html',
  styleUrls: ['./print-bag-tag.component.scss']
})
export class PrintBagTagComponent implements OnInit {

  printingTag = true;
  flowFooter = FLOW_FOOTER;

  constructor(private router: Router) { }

  ngOnInit(): void {
    setTimeout(() => {
      this.printingTag = false;
    }, 3000);
  }
  
  onBack() {
    console.log('click Back');
  }
}
