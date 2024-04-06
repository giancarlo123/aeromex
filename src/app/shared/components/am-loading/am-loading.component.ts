import { Component, OnInit } from '@angular/core';
import { CloudsService } from '@app/services/clouds.service';

@Component({
  selector: 'app-am-loading',
  templateUrl: './am-loading.component.html',
  styleUrls: ['./am-loading.component.scss']
})
export class AmLoadingComponent implements OnInit {

  constructor(
  ) { }

  ngOnInit(): void {
  }

}
