import { Component, Input, OnInit } from '@angular/core';

declare const bootstrap: any;

@Component({
  selector: 'app-am-seat-circle',
  templateUrl: './am-seat-circle.component.html',
  styleUrls: ['./am-seat-circle.component.scss']
})
export class AmSeatCircleComponent implements OnInit {
  @Input() name = 'A1';

  benefits = [
    {
      path: '../../../../assets/images/Group1.svg'
    },
    {
      path: '../../../../assets/images/Group2.svg'
    },
    {
      path: '../../../../assets/images/Vector1.svg'
    },
    {
      path: '../../../../assets/images/Vector2.svg'
    },
    {
      path: '../../../../assets/images/Vector3.svg'
    },
  ];
  
  constructor() { }

  ngOnInit(): void {
  }

}
