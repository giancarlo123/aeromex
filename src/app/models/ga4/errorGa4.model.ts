import { EventGA4 } from "./eventGa4.model";

export class ErrorGA4 extends EventGA4 {

  error_message:string;//Estático
  error_type: string;//El valor proviene del catalago de errores
  error_category: string;//El valor proviene del catalago de errores
  error_code: string;//Se traería el error key
  error_desc:string;//Dinamico
  error_source: string;//Valor ejemplo
  error_url: string;//se toma la url path de web y las pantallas de
  statusCode: string;//Dinamico

  constructor(data){
    super(data)
  }

}
