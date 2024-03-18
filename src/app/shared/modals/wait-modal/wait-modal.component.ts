import { Component, OnDestroy, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { NgbActiveModal, ModalDismissReasons, NgbModal, NgbModalOptions } from '@ng-bootstrap/ng-bootstrap';
import { Subscription, timer } from 'rxjs';
import { GlobalsService } from '@services/globals.service';
import {AmKeyboardService} from "@components/am-keyboard/am-keyboard.service";

@Component({
  selector: 'app-wait-modal',
  templateUrl: './wait-modal.component.html',
  styleUrls: ['./wait-modal.component.scss']
})
export class WaitModalComponent implements OnInit, OnDestroy{

  timer = 15;
  source = timer(1000, 1000);
  suscribeMember: Subscription;
  ngbModalOptions: NgbModalOptions = {
    backdrop : 'static',
    keyboard : false
  };
  closeResult = '';
  constructor(
    private modalService: NgbModal,
    public modal: NgbActiveModal,
    private global: GlobalsService,
    private router: Router,
  ) {
    this.suscribeMember = this.source.subscribe( ()=>{
      this.timer--;
      if (this.timer === 0){
        this.onCancel();
      }
    });
  }
  ngOnDestroy(): void {
    this.suscribeMember.unsubscribe();
  }

  ngOnInit(): void {
  }

  open(content: any): void {
    this.modalService.open(content, {ariaLabelledBy: 'modal-basic-title'}).result.then((result) => {
      this.closeResult = `Closed with: ${result}`;
    }, (reason: any) => {
      this.closeResult = `Dismissed ${this.getDismissReason(reason)}`;
    });
  }

  private getDismissReason(reason: any): string {
    if (reason === ModalDismissReasons.ESC) {
      return 'by pressing ESC';
    } else if (reason === ModalDismissReasons.BACKDROP_CLICK) {
      return 'by clicking on a backdrop';
    } else {
      return `with: ${reason}`;
    }
  }

  onCancel(){
    this.router.navigate(['/']);
    this.global.clearAll();
    this.modalService.dismissAll();
  }
  onConfirm(){
    this.modalService.dismissAll();
  }
  decrementTime(initial: any) {
    const wait = timer(15000,1000)
    const abc = wait.subscribe(val => {
      console.log(val, '-');
      this.timer = initial; - val;
    });
  }


}
