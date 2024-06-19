import {AdminDataInt, AdminOptionInt, AdminResponseInt} from "@app/interfaces/admin.interface";
export class AdminMapper {
  constructor() {
  }

  mapDTOModel(data: AdminResponseInt): AdminDataInt {
    let admin: AdminDataInt = {
      bagTag: true,
      // DISABLE_SEAT_MAP: false,
      DOCV: true,
      HANDLE_OVERWEIGHT_BAG: false,
      noPassportScanner: false,
      outOfService: false,
      Payment: true,
      scale: true,
      SHOW_OVERBOOKING_VOLUNTEER_OFFER: false,
      SHOW_PREMIERE_OFFER: false,
      SHOW_SEAT_SELECT_PREMIERE_OFFER:false,
      TSA: false,
      WAIT_FOR_AGENT: false,
      AM_PLUS_UPSELL: false,
      Payment_And_Weighing_Test: false,
      INTERNATIONALROUTES: true,
      USA_REQUIREMENTS: false,
      showIrops: false,
      showUSPerson: true,
      showSeatMap: true,
      iropReaccommed: false,
    };
    admin.maletas25KG = data.maletas25KG;
    for (const adminElement of data?._collection) {
      if(adminElement.name !== 'LOCALES') {
        if(Object.keys(admin).includes(adminElement.name)) {
          if(adminElement.value === "0" || adminElement.value === "") {
            adminElement.value = "false";
          }
          admin[adminElement.name] = this.determinateValue(adminElement.value);
        }
        else if (typeof  this.determinateValue(adminElement.value) !== "boolean") {
          admin[adminElement.name] = this.determinateValue(adminElement.value);
        }
      }
      else {
        admin[adminElement.name] = adminElement.value.split('~');
      }
    }
    return admin;
  }

  mapModelToResponse(data: AdminDataInt, idKioks: string): AdminResponseInt {
    const values = [];

    Object.entries(data).forEach((row)=>{
      if( row[0] !== "maletas25KG" && row[0] !== "locales" && typeof row[1] !== "object" ) {
        values.push({name: row[0],value: row[1] })
      }
      if(row[0] === "LOCALES") {
        values.push({name: row[0],value: row[1].join('~') })
      }
    });

    return {
      maletas25KG: data.maletas25KG,
      id: idKioks,
      _collection: values
    }
  }
  determinateValue(value: string): any{
    let data: any = value;
    let compareData = value?.toLowerCase()
    if (["true", "false"].includes(compareData)){
      data = compareData === "true";
    }
    return data

  }
}
