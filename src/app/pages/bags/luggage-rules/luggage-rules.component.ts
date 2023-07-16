import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-luggage-rules',
  templateUrl: './luggage-rules.component.html',
  styleUrls: ['./luggage-rules.component.scss']
})
export class LuggageRulesComponent implements OnInit {

  selectedButton = 1;

  constructor(private router: Router) { }

  ngOnInit(): void {
    this.selectButton(this.selectedButton);
  }

  onClose() {
    this.router.navigate(['/review-bags']);
  }

  selectButton(buttonIndex: number) {
    this.selectedButton = buttonIndex;
  }
}
