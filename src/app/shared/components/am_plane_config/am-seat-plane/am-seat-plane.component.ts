import {Component, Input, OnInit} from '@angular/core';

@Component({
  selector: 'app-am-seat-plane',
  templateUrl: './am-seat-plane.component.html',
  styleUrls: ['./am-seat-plane.component.scss']
})
export class AmSeatPlaneComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }
  @Input() id: string;
}
