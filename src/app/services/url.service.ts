import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UrlService {

  private previousUrl: BehaviorSubject<string> = new BehaviorSubject<string>(null);
  public previousUrl$: Observable<string> = this.previousUrl.asObservable();
  public beforeUrl;
  public currentTitle;
  public currentUrl;
  public subFunnelName;
  public currentUrl: string;

  constructor(
    private http: HttpClient,
  ) { }

  setPreviousUrl(previousUrl: string) {
    this.beforeUrl = previousUrl;
    this.previousUrl.next(previousUrl);
  }
}
