import { Component, ElementRef, Input, OnInit, ViewChild } from '@angular/core';
import {SeatMap} from "@app/models/seatMap.model";
import {Router} from "@angular/router";
import {SeatsService} from "@services/seats.service";
import {GlobalsService} from "@services/globals.service";
import {MessagesService} from "@services/messages.service";
import {SeatDivsInt, SeatmapSectionInt} from "@interfaces/*";


@Component({
  selector: 'app-am-map-plane',
  templateUrl: './am-map-plane.component.html',
  styleUrls: ['./am-map-plane.component.scss']
})
export class AmMapPlaneComponent implements OnInit {
  seatMap: Array<SeatMap> = [];
  seatMapSections: Array<SeatmapSectionInt> = []
  @Input() seatDiv: SeatmapSectionInt
  @Input() airplane: string;
  class: string;
  divs: SeatDivsInt[] = [];
  styles = '';
  rowsOfBlock: Array<any> = [];
  @Input() index

  constructor(private router: Router,
              private seatsServ: SeatsService,
              private global: GlobalsService,
              private messages: MessagesService) {
    this.seatMap = this.global.getSeatMapInfo()
    this.seatMapSections = this.seatMap[0].getseatInfo();

  }

  ngOnInit(): void {
    this.class = this.seatDiv.code.trim();
    //console.log('[CLASS]: ',  this.class);
    // this.getSeats();
  }

  getSeats() {
    /* this.divs = this.seatDiv.seatDivs;
     // console.log('getSeatsgetSeats')
     const { rowStart, rowEnd } = this.divs[0];
     const seats = [];
     let rs = rowStart
     for (let index = rowStart; index <= rowEnd; index++) {
       let row = [];
       for (const block of this.divs) {
         // let seat = ''
         let sections = []
         for (const col of block.columns) {
           sections.push(`${rs}${col}`);
         }
         row.push(sections);
       }
       rs++;
       seats.push(row)
     }
     console.log('[seats]', seats);
     this.rowsOfBlock = seats;*/
  }
}
