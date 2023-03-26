import { Injectable } from '@angular/core';
import {HttpClient, HttpHeaders} from '@angular/common/http';
import {Observable} from 'rxjs';
import {environment} from '../../environments/environment';
import { DestinationsInt } from '../interfaces';
import { map } from 'rxjs/operators';
import { DestinationModel, Destinations } from '../models/destinations.model';

@Injectable({
  providedIn: 'root'
})
export class ImagesCmsService {
  urlCms = environment.cmsUrl;
  // urlFares = `http://kiosk-qa-stage-aeromexico.pantheonsite.io`;
  public logo = '';
  constructor(private httpClient: HttpClient) { }

  getLogo(): Observable<any>{
    return this.httpClient.get(`${this.urlCms}/?q=files/checkedbaggagetotem-v2png-0`);
  }

  connectCms(): Observable<any> {
    return this.httpClient.get(`${this.urlCms}/?q=api/v1/modal-branded-fares`);
  }

  getDestinations(): Observable<Array<DestinationModel>>{
    return this.httpClient.get<DestinationModel[]>(`${ this.urlCms }/api/v1/destination-info?language=es&status=1`)
    .pipe( 
      map (
        ( destinations => 
            destinations.map(
              destination => new DestinationModel(destination)
            )
        )
      )
    );
  }

  loadCMSImage(arrival: DestinationModel): Observable<string> {
    const image = arrival.secondaryImage.slice(5);
    return this.httpClient.get(`${ arrival.secondaryImage }`, {
      responseType: "blob"
    }).pipe(
      map(response => {
        const url = window.URL || window.webkitURL;
        return url.createObjectURL(response)
      })
    );
  }

}
