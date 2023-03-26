import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-privacity-policity',
  templateUrl: './privacity-policity.component.html',
  styleUrls: ['./privacity-policity.component.sass']
})
export class PrivacityPolicityComponent implements OnInit {

  constructor(private router: Router) { }

  ngOnInit(): void {
  }
  onClose() {
    this.router.navigate(['/information'])
  }

}
