import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-scan-documents',
  templateUrl: './scan-documents.component.html',
  styleUrls: ['./scan-documents.component.sass']
})
export class ScanDocumentsComponent implements OnInit {
  flag: string;
  constructor( 
    private router: Router,
    private activeRoute: ActivatedRoute
   ) { 
     this.flag = activeRoute.snapshot.params.type;
   }

  ngOnInit(): void {
  }
  onClose() {
    this.router.navigate(['pnr-lookup']);
  }
}
