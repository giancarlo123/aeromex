import {AdminDataInt, AdminOptionInt, AdminResponseInt} from "@app/interfaces/admin.interface";
import { Admin } from '@enums/index'
export class AdminMapper {
  constructor() {
  }

  mapDTOModel(data: AdminResponseInt): AdminDataInt {
    const admin: AdminDataInt = {    };
    admin.maletas25KG = data.maletas25KG;
    for (const adminElement of data._collection) {
      admin[adminElement.name] = this.determinateValue(adminElement.value);
    }
    console.log("[ADMIN]: ", admin)
    return admin;
  }
  determinateValue(value: string): any{
    let data: any = value;
    if (["true", "false"].includes(value)){
      data = value === "true";
    }
    return data

  }
}
/*,
        map((data: AdminDataInt) => {
          const admin = new AdminModel(data);
          console.log("[ADMIN]: ", admin)
          return admin;
        }),*/
