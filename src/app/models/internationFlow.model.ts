import { Passenger } from "./passenger.model";

export class InternationFlow{

  private mCRFFlow: any[] = [
    {mcrs: ['TRAVEL_DOCUMENT','TRAVEL_DOC','INFANT_TRAVEL_DOCUMENT','TRAVEL_DOCUMENT_INFANT','TRAVEL_DOC_INFANT'], view: '/pax/passport', order: 1},
    {mcrs: ['PHONE','EMAIL'], view: '/pax/contactInformation', order: 2},
    {mcrs: ['RESIDENCE_ADDRESS','RESIDENCE_COUNTRY','COUNTRY_OF_RESIDENCE'], view: '/pax/residence', order: 3},
    {mcrs: ['DESTINATION_ADDRESS','DESTINATION_ADDRESS_USA'], view: '/pax/destinationAddress', order: 4},
    {mcrs: ['EMERGENCY_CONTACT','EMERGENCY_CONTACT_USA'], view: '/pax/emergency-contact', order: 5},
    {mcrs: ['VISA_REQUIRED','INFANT_VISA_REQUIRED'], view: '/pax/visa', order: 6},
    {mcrs: ['TIMATIC_STATUS_REQUIRED','INFANT_TIMATIC_STATUS_REQUIRED'], view: '/pax/timatic', order: 7},
  ];
  private missingCheckinRequiredFields: string[];
  public stackViewsInternational: any[];

  constructor(missingCheckinRequiredFields: string[]) {
  //constructor(passenger: Passenger) {
    this.missingCheckinRequiredFields = missingCheckinRequiredFields;
    this.generateFlow();
  }

  //#region  StackViewsInternational

  //Función que permite generar la pila del workFlow de pax
  private generateFlow(){
    this.stackViewsInternational = [];
    let order = 1;
    this.mCRFFlow.forEach(flow => {
      for(let mcr of flow.mcrs){
        const existFlow = this.missingCheckinRequiredFields.find(y=> y.includes(mcr));
        if(existFlow) {
          this.stackViewsInternational.push({view: flow.view, order,active: order==1 ? true:false});
          order ++;
          break;
        }
      }
    });
  }

  //Función que permite ir a la pagina siguiente del flujo de workFlow
  nextPage(){
    const currentPage = this.stackViewsInternational.find(x=> x.active);
    const nextOrderPage = currentPage.order + 1
    currentPage.active =  false;
    const nextPage = this.stackViewsInternational.find(x=> x.order == nextOrderPage);
    if(nextPage){
      nextPage.active = true;
      return nextPage.view;
    }
    return ''
  }

  //Función que permite ir a la pagina anterior del flujo de workFlow
  previousPage(){
    const currentPage = this.stackViewsInternational.find(x=> x.active);
    const previousOrderPage = currentPage.order - 1
    currentPage.active =  false;
    const previousPage = this.stackViewsInternational.find(x=> x.order == previousOrderPage);
    if(previousPage){
      previousPage.active = true;
      return previousPage.view;
    }
    return ''
  }

  //#endregion StackViewsInternational


}
