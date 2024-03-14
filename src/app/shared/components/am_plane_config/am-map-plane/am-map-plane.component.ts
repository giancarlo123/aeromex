import { Component, ElementRef, Input, OnInit, ViewChild } from '@angular/core';
import {SeatMap} from "@app/models/seatMap.model";
import {Router} from "@angular/router";
import {SeatsService} from "@services/seats.service";
import {GlobalsService} from "@services/globals.service";
import {MessagesService} from "@services/messages.service";
import {SeatAirplanes, SeatmapSectionInt} from "@interfaces/*";


@Component({
  selector: 'app-am-map-plane',
  templateUrl: './am-map-plane.component.html',
  styleUrls: ['./am-map-plane.component.scss']
})
export class AmMapPlaneComponent implements OnInit {
  plane= '000';
  seatDiv: '';
  mapDiv: null | HTMLElement;
  showDiv: boolean;
  navTab: boolean;
  seatMap: Array<SeatMap> = [];
  seatMapFirstClass: {};
  @ViewChild('popover-body', { static: true, read: ElementRef }) popover: ElementRef<HTMLElement>;

  constructor(private router: Router,
              private seatsServ: SeatsService,
              private global: GlobalsService,
              private messages: MessagesService) {
    this.seatMap = this.global.getSeatMapInfo()
  }

  ngOnInit(): void {
    const rowsInformation = this.seatMap[0].getseatInfo();
    console.log(rowsInformation,'rowsInformation')
  }

  public getInfoClass(code) {
    const rowsInformation = this.seatMap[0].getseatInfo();
    for(let i= 0; i < rowsInformation.length; i++){
      if(rowsInformation[i].code == code){

        this.seatMapFirstClass = rowsInformation[i].rows._collection;
      }
    }
  }

  asignateClass(){

  }

}
