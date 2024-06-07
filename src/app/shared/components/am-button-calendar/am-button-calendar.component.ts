import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { CloudsService } from '@app/services/clouds.service';
import { AmCalendarComponent } from '@app/shared/modals/am-calendar/am-calendar.component';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { Moment } from 'moment';

@Component({
  selector: 'am-button-calendar',
  templateUrl: './am-button-calendar.component.html',
  styleUrls: ['./am-button-calendar.component.scss']
})
export class AmButtonCalendarComponent implements OnInit {

  dateSelected = null;
  @Input() dayInit: Moment;
  @Input() fullSize: boolean = false;
  @Output() selected: EventEmitter<any> = new EventEmitter();

  constructor(
    private modalService: NgbModal,
    private _cloudsService: CloudsService
  ) { }

  ngOnInit() {
    this.dateSelected = this.dateSelected ?? this.dayInit;
  }

  handleCalendar() {
    const modalRef = this.modalService.open(AmCalendarComponent,
      {
        centered: true,
        size: 'lg',
        backdrop : 'static',
        keyboard : false,
        windowClass: 'Calendar-modal'
      });

    modalRef.componentInstance.daySelected = this.dateSelected;

    modalRef.result.then((value)=> {
      if (value) {
        const { date } = value;
        this.dateSelected = date;
        this.selected.emit(this.dateSelected);
      }    
    });

    this._cloudsService.hideClouds();
  }

}
