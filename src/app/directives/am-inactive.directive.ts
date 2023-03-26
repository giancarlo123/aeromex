import { Directive, HostListener, ElementRef, OnDestroy } from '@angular/core';
import {MessagesService} from "../services/messages.service";
import {Router} from "@angular/router";
import { Subscription, timer } from 'rxjs';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { WaitModalComponent } from '../shared/modals/wait-modal/wait-modal.component';
import { ErrorInt } from '../interfaces';

@Directive({
  selector: '[appAmInactive]'
})
export class AmInactiveDirective implements OnDestroy {
  seconds = 0;
  idInterval;
  timer = 15;
  subscribeReference: Subscription;
  constructor(
      private el: ElementRef,
      private  messages: MessagesService,
      private modalService: NgbModal,
      private  router: Router
  ) {
    this.idInterval = setInterval(() => this.timerIncrement(), 30000); // 1 minute
  }
  @HostListener('mousemove') onMouseMove(){
    this.seconds = 0;
  }
  @HostListener('keypress') onKeyPress(){
    this.seconds = 0;
  }

  timerIncrement() {
    this.seconds = this.seconds + 1;
    if (this.seconds === 2) { // 1 minutes
      
      const modalRef = this.modalService.open( WaitModalComponent,
        {
          centered: true,
          size: 'md',
          backdrop : 'static',
          keyboard : false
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
