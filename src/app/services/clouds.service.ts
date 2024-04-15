import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CloudsService {

  loadingCount = 0;
  private cloudLoading: BehaviorSubject<boolean> = new BehaviorSubject<boolean>(null);
  public cloudLoading$: Observable<boolean> = this.cloudLoading.asObservable();


  showClouds() {
    this.loadingCount++;
    if (this.loadingCount == 1) {
      this.cloudLoading.next(true);
    }
  }

  hideClouds() {
    this.loadingCount--;
    if (this.loadingCount < 0) {
      // in case there is a call miss balance
      this.loadingCount = 0;
    }
    if (this.loadingCount == 0) {
      setTimeout(() =>this.cloudLoading.next(false),    200)

    }
  }
}
