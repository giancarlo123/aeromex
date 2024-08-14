import { Component, OnDestroy, OnInit } from '@angular/core';
import { SharedModule } from "@shared/shared.module";
import { CommonModule, NgClass } from "@angular/common";
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Ga4Service } from '@app/services/ga4.service ';
import { Subscription } from 'rxjs';
import { unsubscribe } from '@app/utils';

@Component({
  standalone: true,
  selector: 'app-select-seat',
  templateUrl: './ga4.component.html',
  styleUrls: ['./ga4.component.scss'],
  imports: [
    SharedModule,
    NgClass,
    CommonModule
  ]
})
export class Ga4Component implements OnInit, OnDestroy {

  frm: FormGroup;
  console: string[] = [];
  subs: Subscription[] = [];
  placeholder = `{
      event: "user_properties",
      funnel_name:"CKI", 
      sub_funnel_name:"", 
      storefront: "es-mx",
      page_location:"/es-mx", 
      page_title:"vuelos de ida", 
      page_referrer:"búsqueda de vuelos", 
      screen_resolution:"1920x1080", 
      language:"English", 
  }`
  initPoc: boolean = false;

  constructor(
    private formBuilder: FormBuilder,
    private _ga4Service: Ga4Service
  ) { }

  ngOnInit(): void {
    this.initForm()
    this.initSubscription();
  }

  ngOnDestroy(): void {
    unsubscribe(this.subs);
  }


  //#region Funciones internas

  initSubscription() {
    const subGa4 = this._ga4Service.listen().subscribe(response => {
      this.onListenG4(response);
    })
    this.subs.push(subGa4);
  }

  initForm() {
    this.frm = this.formBuilder.group({
      event: ['', Validators.required],
    });
  }

  onListenG4(response) {
    const { code, data } = response;
    switch (code) {
      case 'initGa4':
        if (data) {
          this.console.push('Se ha iniciado correctamente Ga4');
          this.initPoc = true;
        }
        break;
      case 'sendEvent':
        this.console.push(`Se ha enviado el evento:
          ${JSON.stringify(this.frm.value)}
        `);
        break
    }
  }
  //#endregion Funciones internas


  //#region Eventos
  onStart() {
    this._ga4Service.initGa4();
  }

  sendEvent() {
    let { event } = this.frm.value;
    event = JSON.stringify(eval("(" + event + ")"));
    event = JSON.parse(event);
    this._ga4Service.sendEvent(event)
    /*
     this._ga4Service.sendEvent({
       event: 'Test-Kiosk',
       pageName: 'ga4',
      })*/
  }

  clearEvent() {
    this.frm.reset();
  }
  //#endregion Eventos

}
