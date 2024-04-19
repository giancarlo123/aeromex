import { Injectable } from '@angular/core';
import {environment} from "@env/environment";
import { init as initFullStory } from '@fullstory/browser';
import { FullStory } from '@fullstory/browser'
import { CussService } from './cuss.service';

@Injectable({
  providedIn: 'root'
})
export class FullStoryService {

  private url = `${environment.urlApi}/kiosk-profile`


  constructor(
    private _cussService: CussService
  ){}

  initStory(){
    initFullStory({
      orgId: 'o-1D1C6T-na1',
      devMode: !environment.production,
      debug: true
    },(data)=>{
      console.log('initStory',data);
    });
  }

  setSession(){
    FullStory('setIdentity', {
      uid: '123456789',
      properties: {
        displayName: 'Test Kiosk',
        email: 'testKiosk@mail.com'
      }
    });
  }

  getSession(){
    const startOfPlayback = FullStory('getSession');
    const playbackAtThisMomentInTime = FullStory('getSession', { format: 'url.now' });
    console.log('startOfPlayback',startOfPlayback)
    console.log('playbackAtThisMomentInTime',playbackAtThisMomentInTime)
  }

  getConsent(){
    FullStory('setIdentity', { consent: true });
  }

  async getFullStory(){
    const observer = await FullStory('observeAsync', {
      type: 'start',
      callback: () => {
        console.log('started');
      }
    });
    return observer;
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
