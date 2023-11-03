import { Component, OnInit, Input } from '@angular/core';
import { AirplaneBlock, SeatDivsInt } from '@interfaces/';

@Component({
  selector: 'app-am-row-seat',
  templateUrl: './am-row-seat.component.html',
  styleUrls: ['./am-row-seat.component.scss']
})
export class AmRowSeatComponent implements OnInit {
  @Input() seatDiv: AirplaneBlock
  divs: SeatDivsInt[] = [];
  styles = '';
  rowsOfBlock: Array<any> = [];
  constructor() {
  }

  ngOnInit(): void {
    // console.log('[seatinfo]: ', this.seatDiv);
    this.getSeats();

    const { sectionStyle } = this.seatDiv
    console.log('rowsOfBlockrowsOfBlock', this.rowsOfBlock)
    Object.entries(sectionStyle).forEach((entrie) => {
      const [key, value] = entrie;
      if (value !== '') {
        this.styles += `${key}: ${value};`
      }
    });
  }


  getSeats() {
    this.divs = this.seatDiv.seatDivs;
    // console.log('getSeatsgetSeats')
    const { rowStart, rowEnd } = this.divs[0];
    const seats = [];
    let rs = rowStart
    for (let index = 0; index < rowEnd; index++) {
      let row = [];
      for (const block of this.divs) {
        // let seat = ''
        let sections = []
        for (const col of block.columns) {
          sections.push(`${col}${rowStart}`);
          rs++;
        }
        row.push(sections);
      }
      seats.push(row)
    }
    // console.log('[seats]', seats);
    console.log(seats, ' dsjhfgjsfhjfd')
    this.rowsOfBlock = seats;
  }
}
