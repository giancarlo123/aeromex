import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-select-new-flight',
  templateUrl: './select-new-flight.component.html',
  styleUrls: ['./select-new-flight.component.scss']
})
export class SelectNewFlightComponent implements OnInit {

  selectFlight:any
  constructor() { }
validatecontinue: boolean = false;
  ngOnInit(): void {
    this.selectFlight = [{
      destination:'MEX', destinationTime: '13:20',origin:'CDG',originTime:'11:30',flight:'AM 223',msg:'Sin escalas, 10h 40m',text : 'Sin costo',check:false
    },{
      destination:'MEX', destinationTime: '13:20',origin:'CDG',originTime:'11:30',flight:'AM 223',msg:'Sin escalas, 10h 40m',text : 'Sin costo',check:false
    },{
      destination:'MEX', destinationTime: '13:20',origin:'CDG',originTime:'11:30',flight:'AM 223',msg:'Sin escalas, 10h 40m',text : 'Sin costo',check:false
    },{
      destination:'MEX', destinationTime: '13:20',origin:'CDG',originTime:'11:30',flight:'AM 223',msg:'Sin escalas, 10h 40m',text : 'Sin costo',check:false
    }]
  }

  activecontinue(flight){
    if(flight.check){
      flight.check = false
      this.validatecontinue = false;
      flight.text = 'Sin costo'
    }else{
      flight.check = true
      this.validatecontinue = true;
      flight.text = 'Seleccionado'
    }

  }

}
