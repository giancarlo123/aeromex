import {Component, EventEmitter, Input, OnInit, Output} from '@angular/core';

@Component({
  selector: 'app-button',
  templateUrl: './button.component.html',
  styleUrls: ['./button.component.sass']
})
export class ButtonComponent implements OnInit {
  @Input() theme = 'primary';
  @Input() width = '92px';
  @Input() height = '56px';
  @Input() text = '';
  @Input() disabled = false;
  @Output() amClick: EventEmitter<any> ;
  constructor() {
    this.amClick = new EventEmitter<any>();
  }

  ngOnInit(): void {}
  onClick(): void {
    this.amClick.emit();
  }

}
