import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-review-seats',
  templateUrl: './review-seats.component.html',
  styleUrls: ['./review-seats.component.sass']
})
export class ReviewSeatsComponent implements OnInit {
  passegers = []
  
  constructor(
    private router: Router
  ) { }

  ngOnInit(): void {
  }

  onBack() {
    this.router.navigate(['/information']);
  }
  onSelect(){
    this.router.navigate(['/seat-map']);
  }

}
