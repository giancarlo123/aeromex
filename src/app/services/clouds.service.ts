import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class CloudsService {
  spinnerCount = 0;
  SHOW_CLOUDS = "SHOW_CLOUDS";
  HIDE_CLOUDS = "HIDE_CLOUDS";

showClouds() {
    this.spinnerCount++;
    if(this.spinnerCount == 1) {
        // $rootScope.$broadcast(vm.SHOW_CLOUDS);
    }
}

hideClouds() {
    this.spinnerCount--;
    if(this.spinnerCount < 0) {
        // in case there is a call miss balance
        this.spinnerCount = 0;
    }
    if(this.spinnerCount == 0) {
        // $rootScope.$broadcast(vm.HIDE_CLOUDS);
    }
}
}
