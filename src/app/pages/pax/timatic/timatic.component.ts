import { Component, ElementRef, OnChanges, OnInit, ViewChild } from '@angular/core';
import { UntypedFormArray, UntypedFormBuilder, FormControl, UntypedFormGroup } from '@angular/forms';
import { ActivatedRouteSnapshot, Router } from '@angular/router';


@Component({
  selector: 'app-timatic',
  templateUrl: './timatic.component.html',
  styleUrls: ['./timatic.component.scss']
})
export class TimaticComponent implements OnInit {

  constructor(private router: Router) { }

  ngOnInit(): void {
  }

  onBack() {
    this.router.navigate(['/flight-info'])
  }
}
