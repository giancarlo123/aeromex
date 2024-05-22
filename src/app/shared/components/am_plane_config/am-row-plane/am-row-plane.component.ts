import { Component, OnInit, Input } from '@angular/core';
import {SeatDivsInt, SeatmapRowInt, SeatmapSectionInt} from "@interfaces/*";

@Component({
  selector: 'app-am-row-plane',
  templateUrl: './am-row-plane.component.html',
  styleUrls: ['./am-row-plane.component.scss']
})
export class AmRowPlaneComponent implements OnInit {
  @Input() seatDiv2:SeatmapRowInt
  rowsOfBlock: Array<any> = [];
  @Input() index
  @Input() classrow;
  @Input() airplane: string;
  constructor() { }

  ngOnInit(): void {
    //console.log('[ROW]: ', this.seatDiv2.code);
    //console.log('[DIV2]: ',  this.seatDiv2);
  }
  @Input() id: string;

}
