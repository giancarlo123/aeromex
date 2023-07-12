import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-print-bag-tag',
  templateUrl: './print-bag-tag.component.html',
  styleUrls: ['./print-bag-tag.component.scss']
})
export class PrintBagTagComponent implements OnInit {

  printingTag = true;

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
