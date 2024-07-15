import { EventGA4 } from "./eventGa4.model";

export class ErrorGA4 extends EventGA4 {

  error_message: string;//Estático
  error_type:  string;//El valor proviene del catalago de errores
  error_category:  string;//El valor proviene del catalago de errores
  error_code:  string;//Se traería el error key
  error_desc: string;//Dinamico
  error_source:  string;//Valor ejemplo
  error_url:  string;//se toma la url path de web y las pantallas de
  statusCode:  string;//Dinamico

  constructor(data){
    super(data)
    this.error_message = data?.error_message;
    this.error_type = data?.error_type;
    this.error_category = data?.error_category;
    this.error_code = data?.error_code;
    this.error_desc = data?.error_desc;
    this.error_source = data?.error_source;
    this.error_url = data?.error_url;
    this.statusCode = data?.statusCode;
  }

}
