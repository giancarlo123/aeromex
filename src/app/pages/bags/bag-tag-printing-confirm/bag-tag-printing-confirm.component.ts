import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-bag-tag-printing-confirm',
  templateUrl: './bag-tag-printing-confirm.component.html',
  styleUrls: ['./bag-tag-printing-confirm.component.scss']
})
export class BagTagPrintingConfirmComponent implements OnInit {
  
  buttonContinue = false ? 'COMENZAR DOCUMENTACIÓN' : 'IMPRIMIR ETIQUETAS';

  constructor(private router: Router) { }

  ngOnInit(): void {
  }

  onViewPolicy() {
    this.router.navigate(['/review-bags/luggage-rules']);
  }

  onBack() {
    console.log('click Back');
  }
}
