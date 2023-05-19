import { Component, OnInit, Output, EventEmitter } from '@angular/core';
// import { Router } from '@angular/router';

@Component({
  selector: 'app-am-bar-frecuent',
  templateUrl: './am-bar-frecuent.component.html',
  styleUrls: ['./am-bar-frecuent.component.scss']
})
export class AmBarFrecuentComponent implements OnInit {
  @Output() add: EventEmitter<any>;
  constructor(
    // private router: Router
  ) {
    this.add = new EventEmitter();
  }

  ngOnInit(): void {
  }
  onFrequentFlyer() {
    this.add.emit();
  }

}
