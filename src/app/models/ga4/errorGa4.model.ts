import { ErrorCategory, ErrorType, StatusCode } from "@app/interfaces/ga4.interface";
import { EventGA4 } from "./eventGa4.model";

export class ErrorGA4 extends EventGA4 {

  error_message: string;//Estático
  error_type:  ErrorType;//El valor proviene del catalago de errores
  error_category:  ErrorCategory;//El valor proviene del catalago de errores
  error_code:  string;//Se traería el error key
  error_desc: string;//Dinamico
  error_source:  string;//Valor ejemplo
  error_url:  string;//se toma la url path de web y las pantallas de
  statusCode:  StatusCode;//Dinamico

  constructor(data){
    super(data)
    if(data.error_category == 'undefinedundefined')
    data.error_category = 'NA'
    this.event = 'am_error'
    this.error_message = data?.error_message || 'NA';
    this.error_type = data?.error_type || 'Error';
    this.error_category = data?.error_category || 'Fix';
    this.error_code = data?.error_code || 'NA';
    this.error_desc = data?.error_desc || 'NA';
    this.error_source = data?.error_source || 'Kiosk';
    this.error_url = data?.error_url || 'NA';
    this.statusCode = data?.statusCode || '400';
  }

}
