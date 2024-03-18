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
  constructor() { }

  ngOnInit(): void {
    console.log('[SEAT ROW]: ', this.seatDiv2);
  }
  @Input() id: string;

}
