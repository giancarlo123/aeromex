import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { AmCalendarComponent } from '@app/shared/modals/am-calendar/am-calendar.component';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'am-button-calendar',
  templateUrl: './am-button-calendar.component.html',
  styleUrls: ['./am-button-calendar.component.scss']
})
export class AmButtonCalendarComponent implements OnInit {

  dateSelected = null;
  @Output() selected: EventEmitter<any> = new EventEmitter();

  constructor(private modalService: NgbModal) { }

  ngOnInit() {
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

    modalRef.result.then((value)=> {
      console.log('value ', value);
      
      this.dateSelected = value;
      this.selected.emit(value);
    });
  }

}
