import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-booking-class-boxes',
  templateUrl: './booking-class-boxes.component.html',
  styleUrls: ['./booking-class-boxes.component.sass']
})
export class BookingClassBoxesComponent implements OnInit {
  @Input() amClass = 'premier';
  @Input() id: string;
  reference = ''
  constructor() { 
    
  }

  ngOnInit(): void {
    this.reference = `#${ this.id }`;
  }

}

