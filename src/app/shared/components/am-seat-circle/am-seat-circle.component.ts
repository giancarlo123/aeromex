import { Component, ElementRef, Input, OnInit, ViewChild } from '@angular/core';

@Component({
  selector: 'app-am-seat-circle',
  templateUrl: './am-seat-circle.component.html',
  styleUrls: ['./am-seat-circle.component.scss']
})
export class AmSeatCircleComponent implements OnInit {
  @Input() name = 'A1';
  @Input() classType = 'PREMIER';

  @ViewChild('popover-body', { static: true, read: ElementRef }) popover: ElementRef<HTMLElement>;

  benefits = [
    {
      path: '../../../../assets/images/Group1.svg'
    },
    {
      path: '../../../../assets/images/Group2.svg'
    },
    {
      path: '../../../../assets/images/Group3.svg'
    },
    {
      path: '../../../../assets/images/Vector1.svg'
    },
    {
      path: '../../../../assets/images/Vector2.svg'
    },
    {
      path: '../../../../assets/images/Vector3.svg'
    },
  ];

  constructor() { }

  ngOnInit(): void {
    // console.log('namenamenamename',this.name)
  }

  asignateClass() {
    let nameClass = '';
    switch(this.classType) {
      case 'PREMIER':
          nameClass = 'bg-class-premier';
        break;
      case 'PLUS':
          nameClass = 'bg-class-plus';
        break;
      case 'PREF':
          nameClass = 'bg-class-pref';
        break;
      case 'EXIT':
          nameClass = 'bg-class-exit';
        break;
      default:
          nameClass = 'bg-class-classic';
    }

    return nameClass;
  }

}
