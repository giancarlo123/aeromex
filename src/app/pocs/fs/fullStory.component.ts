import { Component, OnDestroy, OnInit } from '@angular/core';
import { SharedModule } from "@shared/shared.module";
import { CommonModule, NgClass } from "@angular/common";
import { FullStoryService } from '@app/services/fullStory.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  standalone: true,
  selector: 'app-select-seat',
  templateUrl: './fullStory.component.html',
  styleUrls: ['./fullStory.component.scss'],
  imports: [
    SharedModule,
    NgClass,
    CommonModule
  ]
})
export class FullStoryComponent implements OnInit, OnDestroy {

  frm: FormGroup;
  console: string[] = [];
  listenStorySubs;
  islogin: boolean;
  onlineFullStory:boolean = false;

  constructor(
    private formBuilder: FormBuilder,
    private _fullStoryService: FullStoryService
  ) { }

  ngOnInit(): void {
    this.initForm()
    this.initStory();
  }

  ngOnDestroy(): void {
   
  }


  //#region Funciones internas
  initForm() {
    this.frm = this.formBuilder.group({
      uid: ['', Validators.required],
      name: ['', Validators.required],
      displayName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
    });
  }

  initStory() {
    if (!this.listenStorySubs) {
      this.listenStorySubs = this._fullStoryService.listen().subscribe(response => { this.listenStory(response) })
    }
    this._fullStoryService.initStory();
  }


  listenStory(response) {
    const { code, data } = response
    switch (code) {
      case 'initFullStory':
        if (data.sessionUrl) {
          this.onlineFullStory = true
        }
        this.console.push(JSON.stringify(data.sessionUrl));
        break
      case 'getSession':
        const login = `Sesión iniciada correctamente\nId de Sesión: ${data}`
        this.islogin = data ?? false;
        if(this.islogin){
          this.console.push(login);
        }
        break;
      default:
        this.console.push(JSON.stringify(code));
        this.console.push(JSON.stringify(data));
        break;
    }
    
  }
  //#endregion Funciones internas


  //#region Eventos

  onSesion() {
    if (this.frm.valid && this.onlineFullStory) {
      this._fullStoryService.setSession(this.frm.value);
      this._fullStoryService.getSession();
    }
  }

  onSesionAnonymous() {
    if (this.onlineFullStory) {
      this._fullStoryService.setSessionAnonymous();
      this._fullStoryService.getSession();
    }
  }

  onStart(){
    this._fullStoryService.startCapture();
  }

  onStop(){
    this._fullStoryService.stopCapture();
  }

  onRestart(){
    this._fullStoryService.restartCapture();
  }

  //#endregion Eventos

}
