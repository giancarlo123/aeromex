import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import {SharedModule} from "@shared/shared.module";
import {CommonModule} from "@angular/common";

@Component({
  standalone: true,
  selector: 'app-scan-documents',
  templateUrl: './scan-documents.component.html',
  styleUrls: ['./scan-documents.component.scss'],
  imports: [SharedModule, CommonModule]
})
export class ScanDocumentsComponent implements OnInit {
  flag: string;
  fileVideo: string;
  constructor(
    private router: Router,
    private activeRoute: ActivatedRoute
   ) {
     this.flag = activeRoute.snapshot.params.type;
   }

  ngOnInit(): void {
    this.fileVideo = this.flag === 'passport'? 'AmKioskoPasaporteEmbross_': 'AmKioskoBoletoEmbross';
  }
  onClose() {
    this.router.navigate(['pnr-lookup']);
  }
}
