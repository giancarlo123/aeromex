import {AdminDataInt, AdminOptionInt, AdminResponseInt} from "@app/interfaces/admin.interface";
import { Admin } from '@enums/index'
export class AdminMapper {
  constructor() {
  }

  mapDTOModel(data: AdminResponseInt): AdminDataInt {
    const admin: AdminDataInt = {    };
    admin.maletas25KG = data.maletas25KG;
    for (const adminElement of data._collection) {
      admin[adminElement.name] = adminElement.value;
    }
    console.log("[ADMIN]: ", admin)
    return admin
  }
  determinateValue(value: string):boolean {
    return ['true', 'false'].includes(value)? Boolean(value) : false;

  }
}
