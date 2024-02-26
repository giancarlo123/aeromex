import { Component, OnInit, Input } from '@angular/core';

@Component({
  selector: 'app-am-row-plane',
  templateUrl: './am-row-plane.component.html',
  styleUrls: ['./am-row-plane.component.scss']
})
export class AmRowPlaneComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }
  @Input() id: string;

}
