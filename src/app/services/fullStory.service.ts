import { Injectable } from '@angular/core';
import {environment} from "@env/environment";
import { init as initFullStory } from '@fullstory/browser';
import { FullStory } from '@fullstory/browser'
import { CussService } from './cuss.service';
import { Observable, Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class FullStoryService {

  listen$: Subject<any> = new Subject<any>();
  
  constructor(
    private _cussService: CussService
  ){}

  initStory(){
    window['_fs_capture_on_startup'] = false;
    initFullStory({
      orgId: 'o-1D1C6T-na1',//'o-1XSET3-na1',//'o-1D1C6T-na1',
      devMode: false,//!environment.production,
      debug: false
    },response=>{
      this.listen$.next({code:'initFullStory',data:response});
    });
  }

  setSession(user){
    const {name,displayName,email} = user;
    FullStory('setIdentity', {
      uid: user.uid,
      properties: {
        name,
        displayName,
        email,
      }
    });
  }
  

  setSessionAnonymous(){
    FullStory('setIdentity', {
      anonymous: true
      }
    );
  }
  

  async getSession(){
    const sessionUrlAtTime = await FullStory('getSessionAsync', { format: 'id' });
    this.listen$.next({code:'getSession',data:sessionUrlAtTime});
    return sessionUrlAtTime;
  }

  listen(): Observable<any> {
    return this.listen$.asObservable();
  }


  async startCapture(){
    FullStory('startAsync').then(response=>{
      this.listen$.next({code:'startCapture',data:'transmission start'})
    });
  }

  async stopCapture(){
    FullStory('shutdownAsync').then(response=>{
      this.listen$.next({code:'stopCapture',data:'transmission shutdown'})
    });
  }

  restartCapture(){
    FullStory('restartAsync').then(response=>{
      this.listen$.next({code:'restartCapture',data: response})
    });
  }

  sendPage(){
    FullStory('setProperties', {
      type: 'page',
      properties: {
        pageName: 'InitialKioskAngular', // what is the name of the page?
      },
    });
  }

  trakEvent(){
    FullStory('trackEvent', {
      name: 'EventTestKiosk',
      properties: {
        track: 'Test-initial',
        kiosId: this._cussService.KioskID
      },
    })
  }
}
