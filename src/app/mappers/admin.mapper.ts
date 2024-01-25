import {AdminDataInt, AdminOptionInt, AdminResponseInt} from "@app/interfaces/admin.interface";
import { Admin } from '@enums/index'
export class AdminMapper {
  constructor() {
  }

  mapDTOModel(data: AdminResponseInt): AdminDataInt {
    const admin: AdminDataInt = {    };
    admin.maletas25KG = data.maletas25KG;
    for (const adminElement of data._collection) {
      if(adminElement.name !== 'LOCALES') {
        admin[adminElement.name] = this.determinateValue(adminElement.value);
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
    })

    return {
      maletas25KG: data.maletas25KG,
      id: idKioks,
      _collection: values
    }
  }
  determinateValue(value: string): any{
    let data: any = value;
    if (["true", "false"].includes(value)){
      data = value === "true";
    }
    return data

  }
}
