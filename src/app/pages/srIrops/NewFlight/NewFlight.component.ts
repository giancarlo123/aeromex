import { Component, OnInit } from '@angular/core';
import { AmCalendarComponent } from '@app/shared/modals/am-calendar/am-calendar.component';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-NewFlight',
  templateUrl: './NewFlight.component.html',
  styleUrls: ['./NewFlight.component.scss']
})
export class NewFlightComponent implements OnInit {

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
  }
}
