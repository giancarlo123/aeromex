import {Directive, ElementRef, HostListener, Input, OnDestroy} from '@angular/core';
import {MessagesService} from "../services/messages.service";
import {Router} from "@angular/router";
import {Subscription} from 'rxjs';
import {NgbModal} from '@ng-bootstrap/ng-bootstrap';
import {WaitModalComponent} from '../shared/modals/wait-modal/wait-modal.component';
import {ErrorInt} from '../interfaces';
import {AmKeyboardService} from "@components/am-keyboard/am-keyboard.service";
import { TimerEnum } from '@app/enums/timer.enum';
export type TimerInactive = 'xxs' | 'xs' | 'xs' | 'ch' | 'md' | 'gd' | 'xl' | 'xxl' | 'initial';
@Directive({
  selector: '[appAmInactive]'
})
export class AmInactiveDirective implements OnDestroy {
  seconds = 0;
  interval = 0;
  idInterval;
  timer = 15;
  subscribeReference: Subscription;

  @Input() set appAmInactive (timerEnum: TimerInactive){
    let seconds = 0;
    timerEnum ??= 'ch';
    if (timerEnum){
      seconds = TimerEnum[timerEnum.toLocaleUpperCase()];
    }
    console.log('[appAmInactive - seconds]',seconds)
    this.interval = seconds;
    this.idInterval = setInterval(() => this.timerIncrement(), 1000); // 1 minute
  }
  constructor(
      private el: ElementRef,
      private  messages: MessagesService,
      private modalService: NgbModal,
      private  router: Router,
      private _keyboardServ: AmKeyboardService,
  ) {}
  @HostListener('mousemove') onMouseMove(){
    this.seconds = 0;
  }
  @HostListener('keypress') onKeyPress(){
    this.seconds = 0;
  }

  timerIncrement() {
    this.seconds = this.seconds + 1;
    if (this.seconds === this.interval) { // 1 minutes
      this._keyboardServ.destroy();
      this.messages.closeAll();
      const modalRef = this.modalService.open( WaitModalComponent,
        {
          centered: true,
          size: 'md',
          backdrop : 'static',
          keyboard : false,
          windowClass: ''
        });
        this.subscribeReference = modalRef.closed.subscribe(resp => {
          console.log(resp);

        },
        (error: ErrorInt) =>{

        }, ()=> {
          this.seconds = 0;
        })
    }
  }

  ngOnDestroy(): void {
    clearInterval(this.idInterval);
    // this.subscribeReference.unsubscribe();
  }

}
