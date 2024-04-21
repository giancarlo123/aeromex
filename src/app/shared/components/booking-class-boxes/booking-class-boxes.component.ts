import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-booking-class-boxes',
  templateUrl: './booking-class-boxes.component.html',
  styleUrls: ['./booking-class-boxes.component.scss']
})
export class BookingClassBoxesComponent implements OnInit {
  @Input() amClass = 'premier';
  @Input() id: string;
  title = '';
  reference = '';
  content = '';
  image ='';
  images = [];
  check=false;
  constructor() {

  }

  ngOnInit(): void {
    this.reference = `#${this.id}`;
    switch (this.id) {
      case 'premier':
        this.title = 'Premier';
        this.content = 'seatReview.unavailable';
        this.image = '../../../assets/images/premier/am-premier-Icon.svg';
        this.images = [{url:'../../../assets/images/Group.svg'},{url:'../../../assets/images/premier/seat.svg'},{url:'../../../assets/images/premier/am-premier-Icon.svg'},{url:'../../../assets/images/premier/am-subtract.svg'} ]
        this.check = true;
        break;
      case 'amplus':
        this.title = 'AM Plus';
        this.content = '$60 USD';
        this.image = '../../../assets/images/Am_plus_icon.svg';
        this.images = [{url:'../../../assets/images/Group.svg'},{url:'../../../assets/images/premier/am-premier-Icon.svg'}]
        this.check = true;
        break;
      case 'preferred':
        this.title = 'Preferred';
        this.content = '$32 USD';
        this.image = '../../../assets/images/am-seat-type-preferred.svg';
        this.check = true;
        break;
      case 'exitrow':
        this.title = 'Exit Row';
        this.content = '$38 USD';
        this.image = '';
        this.check = true;
        break;
      default:
        this.title = 'Regular seating';
        this.content = '';
        this.image = '';
        this.check = false;
        break;
    }
    // console.log(this.reference, ' REFERENCEEE')
  }

}
