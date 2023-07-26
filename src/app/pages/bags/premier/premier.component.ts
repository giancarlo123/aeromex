import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-premier',
  templateUrl: './premier.component.html',
  styleUrls: ['./premier.component.scss']
})
export class PremierComponent implements OnInit {

  showFooter:boolean=true;
  constructor() { }

  ngOnInit(): void {
  }

  onContinue(){

  }

  onBack(){

  }
}
