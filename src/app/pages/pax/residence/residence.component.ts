import {AfterViewInit, Component, ElementRef, OnInit, ViewChild} from '@angular/core';
import {FormBuilder, FormControl, FormGroup, Validators} from "@angular/forms";
import {SelectModalComponent} from "@modals/select-modal/select-modal.component";
import {NgbModal} from "@ng-bootstrap/ng-bootstrap";
import {MessagesService} from "@services/messages.service";

@Component({
  selector: 'app-residence',
  templateUrl: './residence.component.html',
  styleUrls: ['./residence.component.scss']
})
export class ResidenceComponent implements OnInit, AfterViewInit {
  formResidence: FormGroup;
  @ViewChild('residence', {static: true}) residence!: ElementRef;
  constructor(
    private fB: FormBuilder,
    private massageServ:MessagesService,
  ) {
    this.formResidence = fB.group({
      residence: [ '' , [ Validators.required ]]
    })

    // this.showModal();
  }

  ngAfterViewInit(): void {
    this.residence.nativeElement.focus();
  }



  ngOnInit(): void {
  }

  clearField(field) {
    this.formResidence.get(field)?.reset();
  }
  showModal() {
    this.massageServ.showListSelect('País de residencia', ['Mexico', 'USA'])
  }
}
