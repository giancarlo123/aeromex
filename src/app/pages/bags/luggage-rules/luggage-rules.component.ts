import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-luggage-rules',
  templateUrl: './luggage-rules.component.html',
  styleUrls: ['./luggage-rules.component.scss']
})
export class LuggageRulesComponent implements OnInit {

  constructor(private router: Router) { }

  ngOnInit(): void {
  }

  onClose() {
    this.router.navigate(['/review-bags']);
  }

}
