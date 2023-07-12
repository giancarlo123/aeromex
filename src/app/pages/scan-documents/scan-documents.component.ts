import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-scan-documents',
  templateUrl: './scan-documents.component.html',
  styleUrls: ['./scan-documents.component.scss']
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
