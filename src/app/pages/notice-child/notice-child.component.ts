import { Component, OnInit } from '@angular/core';
import { GlobalsService } from '@services/globals.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-notice-child',
  templateUrl: './notice-child.component.html',
  styleUrls: ['./notice-child.component.scss']
})
export class NoticeChildComponent implements OnInit{
  imageChild: any = 'assets/images/Child.png';
  arrayPoints: string[] = ["childNotice.point1","childNotice.point2","childNotice.point3","childNotice.point4"]

  constructor( 
    private router: Router,
    private global: GlobalsService
    ) { }

  ngOnInit(): void {
  }

  onFinish() {
    this.global.clearAll();
    this.router.navigate(['/home'])
  }
}
