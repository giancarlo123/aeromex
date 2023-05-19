import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-am-seat-circle',
  templateUrl: './am-seat-circle.component.html',
  styleUrls: ['./am-seat-circle.component.scss']
})
export class AmSeatCircleComponent implements OnInit {
  @Input() name = 'A1'
  constructor() { }

  ngOnInit(): void {
  }

}
