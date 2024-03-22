import {Component, Input, OnInit} from '@angular/core';
import {NgbActiveModal} from "@ng-bootstrap/ng-bootstrap";

@Component({
  selector: 'app-magnify-video-modal',
  templateUrl: './magnify-video-modal.component.html',
  styleUrls: ['./magnify-video-modal.component.scss']
})
export class MagnifyVideoModalComponent implements OnInit {
  @Input() source: string;
  video = '';
  constructor(
    private modal: NgbActiveModal,
  ) { }

  ngOnInit(): void {
    this.video = this.source
  }
  onClose() {
    this.modal.close()
  }

}
